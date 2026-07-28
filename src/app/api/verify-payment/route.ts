import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { createServerSupabaseClient, createServiceRoleSupabaseClient } from "@/lib/supabase/server";
import { PLANS } from "@/types/subscription";
import { sendPaymentReceipt } from "@/lib/email/resend";
import { checkRateLimit, getClientIp, rateLimitResponse } from "@/lib/rate-limit";
import { getPlanAiCredits } from "@/lib/subscription";

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const limit = checkRateLimit(
      `verify-payment:${user.id}:${getClientIp(request.headers)}`,
      20,
      60 * 60 * 1000
    );
    if (!limit.allowed) {
      return NextResponse.json(rateLimitResponse(limit.retryAfter), {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfter) },
      });
    }

    let razorpay_order_id: string, razorpay_payment_id: string, razorpay_signature: string, planId: string;
    try {
      const body = await request.json();
      razorpay_order_id = body?.razorpay_order_id;
      razorpay_payment_id = body?.razorpay_payment_id;
      razorpay_signature = body?.razorpay_signature;
      planId = body?.planId;
    } catch {
      return NextResponse.json({ error: "Invalid payment request payload." }, { status: 400 });
    }

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !planId) {
      return NextResponse.json({ error: "Missing payment verification fields." }, { status: 400 });
    }

    const secret = process.env.RAZORPAY_KEY_SECRET;
    const plan = PLANS.find((item) => item.id === planId && item.price > 0);

    if (!secret || !plan) {
      return NextResponse.json(
        { error: !secret ? "RAZORPAY_KEY_SECRET is not configured on server." : "Invalid plan selected." },
        { status: 500 }
      );
    }

    const expected = crypto
      .createHmac("sha256", secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expected !== razorpay_signature) {
      return NextResponse.json({ error: "Invalid payment signature." }, { status: 400 });
    }

    let adminSupabase: ReturnType<typeof createServiceRoleSupabaseClient>;
    try {
      adminSupabase = createServiceRoleSupabaseClient();
    } catch (error) {
      console.error("Supabase service role config error:", error);
      return NextResponse.json(
        { error: "Payment verification storage is not configured (SUPABASE_SERVICE_ROLE_KEY missing)." },
        { status: 500 }
      );
    }

    const { data: payment, error: paymentError } = await adminSupabase
      .from("payments")
      .select("id, amount, currency, plan, duration_days, status")
      .eq("razorpay_order_id", razorpay_order_id)
      .eq("user_id", user.id)
      .single();

    if (paymentError || !payment) {
      return NextResponse.json({ error: "Payment order not found." }, { status: 404 });
    }

    const amountMatches = Number(payment.amount) === plan.price * 100;
    const planMatches =
      payment.plan === plan.id &&
      payment.currency === "INR" &&
      Number(payment.duration_days) === plan.duration_days &&
      amountMatches;

    if (!planMatches) {
      return NextResponse.json(
        { error: "Payment order does not match the selected plan." },
        { status: 400 }
      );
    }

    // Idempotent: already verified — still ensure profile is on the paid plan.
    if (payment.status === "paid") {
      const { data: existingProfile } = await adminSupabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (existingProfile?.plan === plan.id) {
        return NextResponse.json({
          success: true,
          alreadyProcessed: true,
          plan: plan.id,
          planName: plan.name,
          plan_expires_at: existingProfile.plan_expires_at,
          profile: existingProfile,
        });
      }
    }

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + plan.duration_days);

    const { error: paymentUpdateError } = await adminSupabase
      .from("payments")
      .update({
        razorpay_payment_id,
        status: "paid",
      })
      .eq("razorpay_order_id", razorpay_order_id)
      .eq("user_id", user.id);

    if (paymentUpdateError) {
      console.error("Payment update error:", paymentUpdateError);
      return NextResponse.json({ error: "Could not update payment status." }, { status: 500 });
    }

    const planAiCredits = getPlanAiCredits(plan.id);

    const { data: updatedProfile, error: profileUpdateError } = await adminSupabase
      .from("profiles")
      .update({
        plan: plan.id,
        plan_expires_at: expiresAt.toISOString(),
        downloads_used: 0,
        downloads_limit: plan.downloadsLimit,
        ai_creations_used: 0,
        ai_creations_limit: plan.aiCreationsLimit,
        free_tailors_used: 0,
        free_tailors_limit: planAiCredits,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id)
      .select("*")
      .single();

    if (profileUpdateError || !updatedProfile) {
      console.error("Plan update error:", profileUpdateError);
      return NextResponse.json(
        { error: "Payment verified but plan could not be updated on your profile." },
        { status: 500 }
      );
    }

    await sendPaymentReceipt({
      to: updatedProfile.email || user.email,
      name: updatedProfile.full_name,
      planName: plan.name,
      amount: plan.price * 100,
      expiresAt: expiresAt.toISOString(),
      paymentId: razorpay_payment_id,
    }).catch((error) => console.error("Payment receipt email error:", error));

    return NextResponse.json({
      success: true,
      plan: plan.id,
      planName: plan.name,
      plan_expires_at: expiresAt.toISOString(),
      profile: updatedProfile,
    });
  } catch (globalErr: unknown) {
    console.error("Unhandled error in /api/verify-payment:", globalErr);
    const errObj = globalErr as { message?: string };
    return NextResponse.json(
      { error: errObj?.message || "An unexpected server error occurred during verification." },
      { status: 500 }
    );
  }
}
