import { NextResponse } from "next/server";
import { createServerSupabaseClient, createServiceRoleSupabaseClient } from "@/lib/supabase/server";
import { checkDownloadLimit } from "@/lib/subscription";

export async function POST() {
  try {
    const supabase = createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Please sign in to download resumes." }, { status: 401 });
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("plan, plan_expires_at, downloads_used, downloads_limit")
      .eq("id", user.id)
      .single();

    if (profileError || !profile) {
      return NextResponse.json({ error: "Could not load user profile." }, { status: 500 });
    }

    const downloadCheck = checkDownloadLimit(profile);

    if (!downloadCheck.allowed) {
      const message =
        downloadCheck.reason === "no_active_plan"
          ? "You need an active subscription plan to download resumes. Please upgrade your plan."
          : `You have reached your resume download limit (${downloadCheck.used}/${downloadCheck.limit}). Please upgrade your plan to continue downloading.`;

      return NextResponse.json(
        {
          allowed: false,
          reason: downloadCheck.reason,
          error: message,
          downloadsUsed: downloadCheck.used,
          downloadsLimit: downloadCheck.limit,
        },
        { status: 403 }
      );
    }

    const adminSupabase = createServiceRoleSupabaseClient();
    const newUsed = (profile.downloads_used ?? 0) + 1;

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

    return NextResponse.json({
      allowed: true,
      downloadsUsed: newUsed,
      downloadsLimit: downloadCheck.limit,
      remaining: Math.max(0, downloadCheck.limit - newUsed),
    });
  } catch (error: unknown) {
    console.error("Error in /api/record-download:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
