import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getProfileBenefits } from "@/lib/subscription";

const allowedSources = new Set(["manual", "upload_pdf", "upload_docx"]);

export async function POST(request: NextRequest) {
  const supabase = createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { title, structured_data, raw_text, source } = body;

    if (!title || !structured_data) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("plan, plan_expires_at")
      .eq("id", user.id)
      .single();

    if (!profile) {
      return NextResponse.json({ error: "Profile not found" }, { status: 404 });
    }

    const benefits = getProfileBenefits(profile);
    if (benefits.maxResumes !== -1) {
      const { count, error: countError } = await supabase
        .from("resumes")
        .select("id", { count: "exact", head: true })
        .eq("user_id", user.id);

      if (countError) {
        console.error("Resume count error:", countError);
        return NextResponse.json({ error: "Could not check resume limit." }, { status: 500 });
      }

      if ((count ?? 0) >= benefits.maxResumes) {
        return NextResponse.json(
          {
            error: `Your plan allows up to ${benefits.maxResumes} saved resume${benefits.maxResumes === 1 ? "" : "s"}. Upgrade to save more.`,
            upgradeRequired: true,
            maxResumes: benefits.maxResumes,
          },
          { status: 403 }
        );
      }
    }

    const resumeSource =
      typeof source === "string" && allowedSources.has(source) ? source : "manual";

    const { data, error } = await supabase
      .from("resumes")
      .insert({
        user_id: user.id,
        title,
        raw_text: typeof raw_text === "string" ? raw_text : null,
        structured_data,
        source: resumeSource,
        is_master: false,
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error: unknown) {
    console.error("Create resume error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create resume" },
      { status: 500 }
    );
  }
}

export async function GET() {
  const supabase = createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("resumes")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}
