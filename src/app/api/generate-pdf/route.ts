import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { ResumeSection } from "@/types/resume";

import { renderResumeTemplate } from "@/lib/templates";
import type { ResumeTemplate } from "@/types/resume";
import { checkRateLimit, getClientIp, rateLimitResponse } from "@/lib/rate-limit";
import { profileHasFeature } from "@/lib/subscription";

export async function POST(request: NextRequest) {
  const supabase = createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  /* ─── Enforce download access based on plan ─────── */
  const { data: profile } = await supabase
    .from("profiles")
    .select("plan, plan_expires_at, free_tailors_used, free_tailors_limit")
    .eq("id", user.id)
    .single();

  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  const canDownload = profileHasFeature(profile, "downloads");
  if (!canDownload) {
    return NextResponse.json(
      {
        error: "PDF/DOCX downloads require a paid plan. Upgrade to unlock unlimited downloads.",
        upgradeRequired: true,
      },
      { status: 403 }
    );
  }

  const limit = checkRateLimit(
    `generate-pdf:${user.id}:${getClientIp(request.headers)}`,
    60,
    60 * 60 * 1000
  );
  if (!limit.allowed) {
    return NextResponse.json(rateLimitResponse(limit.retryAfter), {
      status: 429,
      headers: { "Retry-After": String(limit.retryAfter) },
    });
  }

  const body = (await request.json()) as {
    tailoredResumeId?: string;
    data?: ResumeSection;
    template?: ResumeTemplate;
    customization?: import("@/types/resume-editor").ResumeRenderOptions;
  };
  let resumeData = body.data;
  let templateToUse = body.template;

  if (body.tailoredResumeId) {
    const { data, error } = await supabase
      .from("tailored_resumes")
      .select("tailored_data, template, download_count")
      .eq("id", body.tailoredResumeId)
      .eq("user_id", user.id)
      .single();

    if (error || !data) {
      return NextResponse.json({ error: "Resume not found" }, { status: 404 });
    }

    resumeData = data.tailored_data as ResumeSection;
    templateToUse = templateToUse || (data.template as ResumeTemplate) || "modern";
    await supabase
      .from("tailored_resumes")
      .update({ download_count: (data.download_count ?? 0) + 1 })
      .eq("id", body.tailoredResumeId)
      .eq("user_id", user.id);
  }

  if (!resumeData) {
    return NextResponse.json({ error: "Missing resume data" }, { status: 400 });
  }

  return new NextResponse(renderResumeTemplate(resumeData, templateToUse, body.customization), {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Disposition": 'inline; filename="resumekraft-resume.html"',
    },
  });
}
