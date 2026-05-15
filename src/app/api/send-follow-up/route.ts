import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { sendFollowUpReminder } from "@/lib/email/resend";
import { checkRateLimit, getClientIp, rateLimitResponse } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  const supabase = createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const limit = checkRateLimit(
    `send-follow-up:${user.id}:${getClientIp(request.headers)}`,
    20,
    60 * 60 * 1000
  );
  if (!limit.allowed) {
    return NextResponse.json(rateLimitResponse(limit.retryAfter), {
      status: 429,
      headers: { "Retry-After": String(limit.retryAfter) },
    });
  }

  const { applicationId } = (await request.json()) as { applicationId?: string };
  if (!applicationId) {
    return NextResponse.json({ error: "Missing application id" }, { status: 400 });
  }

  const { data: application, error } = await supabase
    .from("applications")
    .select("company_name, job_title, follow_up_date, notes")
    .eq("id", applicationId)
    .eq("user_id", user.id)
    .single();

  if (error || !application) {
    return NextResponse.json({ error: "Application not found" }, { status: 404 });
  }

  const result = await sendFollowUpReminder({
    to: user.email,
    companyName: application.company_name,
    jobTitle: application.job_title,
    followUpDate: application.follow_up_date,
    notes: application.notes,
  });

  return NextResponse.json({
    success: true,
    skipped: "skipped" in result ? result.skipped : false,
  });
}
