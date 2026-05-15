import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { createServerSupabaseClient, createServiceRoleSupabaseClient } from "@/lib/supabase/server";
import { PLANS } from "@/types/subscription";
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
    `create-order:${user.id}:${getClientIp(request.headers)}`,
    10,
    60 * 60 * 1000
  );
  if (!limit.allowed) {
    return NextResponse.json(rateLimitResponse(limit.retryAfter), {
      status: 429,
      headers: { "Retry-After": String(limit.retryAfter) },
    });
  }

  const { planId } = (await request.json()) as { planId: string };
  const plan = PLANS.find((item) => item.id === planId && item.price > 0);

  if (!plan) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return NextResponse.json(
      { error: "Razorpay keys are not configured." },
      { status: 500 }
    );
  }

  const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
  const order = await razorpay.orders.create({
    amount: plan.price * 100,
    currency: "INR",
    receipt: `rk_${user.id.slice(0, 8)}_${Date.now()}`,
    notes: { user_id: user.id, plan_id: plan.id },
  });

  let adminSupabase: ReturnType<typeof createServiceRoleSupabaseClient>;
  try {
    adminSupabase = createServiceRoleSupabaseClient();
  } catch (error) {
    console.error("Supabase service role config error:", error);
    return NextResponse.json(
      { error: "Payment storage is not configured." },
      { status: 500 }
    );
  }

  const { error: paymentInsertError } = await adminSupabase.from("payments").insert({
    user_id: user.id,
    razorpay_order_id: order.id,
    amount: plan.price * 100,
    currency: "INR",
    plan: plan.id,
    duration_days: plan.duration_days,
    status: "created",
  });

  if (paymentInsertError) {
    console.error("Payment record insert error:", paymentInsertError);
    return NextResponse.json(
      { error: "Payment order was created but could not be saved." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    keyId,
    plan,
  });
}
