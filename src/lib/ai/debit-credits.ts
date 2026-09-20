/**
 * Shared helpers to debit AI credits after a successful generation.
 */

import { createServiceRoleSupabaseClient } from "@/lib/supabase/server";
import { checkAiCredits, type ProfileLike } from "@/lib/subscription";
import { getAiCreditCost, type AiFeatureId } from "@/lib/ai/credit-costs";

export function assertAiCredits(
  profile: ProfileLike,
  feature: AiFeatureId
): { ok: true; cost: number; remaining: number; limit: number } | { ok: false; status: number; body: Record<string, unknown> } {
  const cost = getAiCreditCost(feature);
  const credits = checkAiCredits(profile);

  if (cost <= 0) {
    return { ok: true, cost: 0, remaining: credits.remaining, limit: credits.limit };
  }

  if (!credits.allowed || credits.remaining < cost) {
    return {
      ok: false,
      status: 403,
      body: {
        error: `You've used all ${credits.limit} AI credits for your plan. Upgrade to get more credits.`,
        feature,
        creditCost: cost,
        creditsUsed: profile.free_tailors_used ?? 0,
        creditsLimit: credits.limit,
        creditsRemaining: credits.remaining,
      },
    };
  }

  return { ok: true, cost, remaining: credits.remaining, limit: credits.limit };
}

export async function debitAiCredits(
  userId: string,
  profile: ProfileLike,
  feature: AiFeatureId,
  cost: number
): Promise<{ error?: string; creditsRemaining: number }> {
  if (cost <= 0) {
    const credits = checkAiCredits(profile);
    return { creditsRemaining: credits.remaining };
  }

  const used = (profile.free_tailors_used ?? 0) + cost;
  const admin = createServiceRoleSupabaseClient();
  const { error } = await admin
    .from("profiles")
    .update({
      free_tailors_used: used,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);

  if (error) {
    console.error(`AI credit debit failed (${feature}):`, error);
    return { error: "AI credit usage could not be recorded.", creditsRemaining: checkAiCredits(profile).remaining };
  }

  const limit = checkAiCredits(profile).limit;
  return { creditsRemaining: Math.max(0, limit - used) };
}
