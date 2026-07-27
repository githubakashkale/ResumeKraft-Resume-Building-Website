import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_MODEL } from "@/lib/ai/gemini";
import { runWithGeminiRetry } from "@/lib/ai/gemini-retry";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { checkRateLimit, getClientIp, rateLimitResponse } from "@/lib/rate-limit";
import { profileHasFeature } from "@/lib/subscription";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    /* ─── Gate AI suggestions behind paid plans ─────── */
    const { data: profile } = await supabase
      .from("profiles")
      .select("plan, plan_expires_at, free_tailors_used, free_tailors_limit")
      .eq("id", user.id)
      .single();

    if (!profile) {
      return NextResponse.json({ error: "Profile not found" }, { status: 404 });
    }

    if (!profileHasFeature(profile, "aiSuggestions")) {
      return NextResponse.json(
        {
          error: "AI suggestions are available on paid plans. Upgrade to unlock smart resume suggestions.",
          upgradeRequired: true,
        },
        { status: 403 }
      );
    }

    const limit = checkRateLimit(
      `resume-suggestions:${user.id}:${getClientIp(req.headers)}`,
      20,
      60 * 60 * 1000
    );
    if (!limit.allowed) {
      return NextResponse.json(rateLimitResponse(limit.retryAfter), {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfter) },
      });
    }

    const { type, data } = await req.json();

    if (type !== "summary" && type !== "skills") {
      return NextResponse.json({ error: "Invalid suggestion type" }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: "Gemini API key not configured" }, { status: 500 });
    }

    const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });

    let prompt = "";

    if (type === "summary") {
      prompt = `Generate a professional resume summary (3-4 lines) based on the following details:
      Name: ${data.name || "N/A"}
      Experience: ${JSON.stringify(data.experience || [])}
      Education: ${JSON.stringify(data.education || [])}
      Skills: ${JSON.stringify(data.skills || [])}
      
      The summary should be impactful and ATS-friendly. Return ONLY the summary text.`;
    } else if (type === "skills") {
      prompt = `Suggest a list of technical and soft skills for a professional with the following background:
      Experience: ${JSON.stringify(data.experience || [])}
      Education: ${JSON.stringify(data.education || [])}
      Current Skills: ${JSON.stringify(data.skills || [])}
      
      Return a JSON object with three arrays: "technical", "tools", and "soft". 
      Include 5-7 skills in each category. Return ONLY the JSON object.`;
    }

    const result = await runWithGeminiRetry(() => model.generateContent(prompt));
    const response = await result.response;
    const text = response.text();

    if (type === "skills") {
      try {
        const cleanJson = text.replace(/```json|```/g, "").trim();
        return NextResponse.json(JSON.parse(cleanJson));
      } catch {
        return NextResponse.json({ error: "Failed to parse AI response" }, { status: 500 });
      }
    }

    return NextResponse.json({ result: text });
  } catch (error: unknown) {
    console.error("AI Suggestion error:", error);
    return NextResponse.json({ error: error instanceof Error ? error.message : "AI suggestion failed" }, { status: 500 });
  }
}
