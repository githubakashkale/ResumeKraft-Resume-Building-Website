import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { createServerSupabaseClient, createServiceRoleSupabaseClient } from "@/lib/supabase/server";
import { PLANS } from "@/types/subscription";
import { checkRateLimit, getClientIp, rateLimitResponse } from "@/lib/rate-limit";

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

    let planId: string | undefined;
    try {
      const body = await request.json();
      planId = body?.planId;
    } catch {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }

    const plan = PLANS.find((item) => item.id === planId && item.price > 0);

    if (!plan) {
      return NextResponse.json({ error: "Invalid plan selected." }, { status: 400 });
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("plan, plan_expires_at")
      .eq("id", user.id)
      .single();

    if (profile && profile.plan && profile.plan !== "free" && profile.plan_expires_at) {
      const isExpired = new Date(profile.plan_expires_at) <= new Date();
      if (!isExpired) {
        const currentPlanObj = PLANS.find((p) => p.id === profile.plan) ?? { price: 0 };
        if (plan.price <= currentPlanObj.price) {
          return NextResponse.json(
            { error: "You cannot downgrade or repurchase a lower plan while your current plan is active. Please select a higher plan to upgrade." },
            { status: 400 }
          );
        }
      }
    }

    const keyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      const missing = [];
      if (!keyId) missing.push("RAZORPAY_KEY_ID (or NEXT_PUBLIC_RAZORPAY_KEY_ID)");
      if (!keySecret) missing.push("RAZORPAY_KEY_SECRET");
      return NextResponse.json(
        { error: `Razorpay key configuration missing in environment: ${missing.join(", ")}` },
        { status: 500 }
      );
    }

    let order: { id: string; amount: number; currency: string };
    try {
      const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
      order = (await razorpay.orders.create({
        amount: plan.price * 100,
        currency: "INR",
        receipt: `rk_${user.id.slice(0, 8)}_${Date.now()}`,
        notes: { user_id: user.id, plan_id: plan.id },
      })) as { id: string; amount: number; currency: string };
    } catch (orderErr: unknown) {
      console.error("Razorpay order creation error:", orderErr);
      const errObj = orderErr as { error?: { description?: string }; description?: string; message?: string };
      const rzpMsg =
        errObj?.error?.description ||
        errObj?.description ||
        errObj?.message ||
        "Razorpay rejected order creation. Please check your Razorpay Key ID and Secret.";
      return NextResponse.json(
        { error: `Razorpay Error: ${rzpMsg}` },
        { status: 400 }
      );
    }

    let adminSupabase: ReturnType<typeof createServiceRoleSupabaseClient>;
    try {
      adminSupabase = createServiceRoleSupabaseClient();
    } catch (error) {
      console.error("Supabase service role config error:", error);
      return NextResponse.json(
        { error: "Payment storage is not configured (SUPABASE_SERVICE_ROLE_KEY missing)." },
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
        { error: "Payment order was created but could not be saved to database." },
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
  } catch (globalErr: unknown) {
    console.error("Unhandled error in /api/create-order:", globalErr);
    const errObj = globalErr as { message?: string };
    return NextResponse.json(
      { error: errObj?.message || "An unexpected server error occurred." },
      { status: 500 }
    );
  }
}
