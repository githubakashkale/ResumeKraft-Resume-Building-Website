import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient, createServiceRoleSupabaseClient } from "@/lib/supabase/server";
import {
  resolveDownloadEntitlement,
  type DownloadFormat,
} from "@/lib/subscription";

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Please sign in to download resumes." }, { status: 401 });
    }

    let format: DownloadFormat = "pdf";
    try {
      const body = (await request.json()) as { format?: string };
      if (body?.format === "docx" || body?.format === "pdf") {
        format = body.format;
      }
    } catch {
      // Empty body defaults to PDF (backwards compatible).
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("plan, plan_expires_at, downloads_used, downloads_limit")
      .eq("id", user.id)
      .single();

    if (profileError || !profile) {
      return NextResponse.json({ error: "Could not load user profile." }, { status: 500 });
    }

    const entitlement = resolveDownloadEntitlement(profile, format);

    if (!entitlement.allowed) {
      const message =
        entitlement.reason === "docx_requires_plan"
          ? "DOCX downloads require an active paid plan. You can still download a watermarked PDF for free."
          : entitlement.reason === "limit_reached"
            ? `You have reached your clean download limit (${entitlement.used}/${entitlement.limit}). Upgrade for more DOCX downloads, or export a watermarked PDF instead.`
            : "You need an active subscription plan to download clean resumes. Free accounts can download watermarked PDFs.";

      return NextResponse.json(
        {
          allowed: false,
          reason: entitlement.reason,
          error: message,
          watermark: entitlement.watermark,
          downloadsUsed: entitlement.used,
          downloadsLimit: entitlement.limit,
        },
        { status: 403 }
      );
    }

    let newUsed = entitlement.used;

    if (entitlement.countsTowardQuota) {
      const adminSupabase = createServiceRoleSupabaseClient();
      newUsed = entitlement.used + 1;

      const { error: updateError } = await adminSupabase
        .from("profiles")
        .update({
          downloads_used: newUsed,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id);

      if (updateError) {
        console.error("Failed to record download usage:", updateError);
        return NextResponse.json(
          { error: "Could not update download quota." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({
      allowed: true,
      format,
      watermark: entitlement.watermark,
      countsTowardQuota: entitlement.countsTowardQuota,
      downloadsUsed: newUsed,
      downloadsLimit: entitlement.limit,
      remaining: entitlement.countsTowardQuota
        ? Math.max(0, entitlement.limit - newUsed)
        : -1,
    });
  } catch (error: unknown) {
    console.error("Error in /api/record-download:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
