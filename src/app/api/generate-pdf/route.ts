import { NextRequest, NextResponse } from "next/server";
import {
  createServerSupabaseClient,
  createServiceRoleSupabaseClient,
} from "@/lib/supabase/server";
import type { ResumeSection } from "@/types/resume";

import { renderResumeTemplate } from "@/lib/templates";
import type { ResumeTemplate } from "@/types/resume";
import { checkRateLimit, getClientIp, rateLimitResponse } from "@/lib/rate-limit";
import {
  resolveDownloadEntitlement,
  type DownloadEntitlement,
} from "@/lib/subscription";

export async function POST(request: NextRequest) {
  const supabase = createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let entitlement: DownloadEntitlement = {
    allowed: true,
    watermark: true,
    countsTowardQuota: false,
    used: 0,
    limit: 0,
    remaining: -1,
  };

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select(
        "plan, plan_expires_at, downloads_used, downloads_limit, free_tailors_used, free_tailors_limit"
      )
      .eq("id", user.id)
      .single();

    if (!profile) {
      return NextResponse.json({ error: "Profile not found" }, { status: 404 });
    }

    entitlement = resolveDownloadEntitlement(profile, "pdf");
  }

  // Server decides watermark — ignore any client-supplied showWatermark flag.
  if (!entitlement.allowed) {
    const message =
      entitlement.reason === "limit_reached"
        ? `You have reached your clean download limit (${entitlement.used}/${entitlement.limit}). You can still export a watermarked PDF, or upgrade for more clean downloads.`
        : "PDF download is not available for your account.";

    return NextResponse.json(
      {
        error: message,
        upgradeRequired:
          entitlement.reason === "limit_reached" ||
          entitlement.reason === "no_active_plan",
        watermark: entitlement.watermark,
      },
      { status: 403 }
    );
  }

  const limit = checkRateLimit(
    user
      ? `generate-pdf:${user.id}:${getClientIp(request.headers)}`
      : `generate-pdf:guest:${getClientIp(request.headers)}`,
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
    if (!user) {
      return NextResponse.json(
        { error: "Please sign in to export saved tailored resumes." },
        { status: 401 }
      );
    }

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

  let downloadsUsedAfterExport = entitlement.used;
  if (user && entitlement.countsTowardQuota) {
    const adminSupabase = createServiceRoleSupabaseClient();
    downloadsUsedAfterExport = entitlement.used + 1;

    const { error: usageError } = await adminSupabase
      .from("profiles")
      .update({
        downloads_used: downloadsUsedAfterExport,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (usageError) {
      console.error("Failed to record PDF download usage:", usageError);
      return NextResponse.json(
        { error: "Could not update download quota." },
        { status: 500 }
      );
    }
  }

  const safeCustomization = { ...(body.customization ?? {}) };
  delete safeCustomization.showWatermark;

  const html = renderResumeTemplate(resumeData, templateToUse, {
    ...safeCustomization,
    showWatermark: entitlement.watermark,
  });

  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Disposition": 'inline; filename="resumekraft-resume.html"',
      "X-ResumeKraft-Watermark": entitlement.watermark ? "1" : "0",
      "X-ResumeKraft-Downloads-Used": String(downloadsUsedAfterExport),
      "X-ResumeKraft-Downloads-Limit": String(entitlement.limit),
    },
  });
}
