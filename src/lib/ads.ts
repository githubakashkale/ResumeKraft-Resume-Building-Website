/**
 * Central AdSense visibility helpers.
 * Client ID enables site verification script; ad units stay off until slot env vars are set.
 * Never enable AdSense Auto ads across the whole app — use manual AdSlot placements only.
 */

import { shouldShowAds, type ProfileLike } from "@/lib/subscription";

export type AdPlacement =
  | "homepage"
  | "tools"
  | "templates"
  | "dashboard_free"
  | "resources";

/** Placements that are allowed to render ads for eligible (non-premium) users. */
const ALLOWED_PLACEMENTS = new Set<AdPlacement>([
  "homepage",
  "tools",
  "templates",
  "dashboard_free",
  "resources",
]);

export function isAdSenseConfigured(): boolean {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();
  return Boolean(client && client.startsWith("ca-pub-"));
}

export function getAdSenseClient(): string | null {
  if (!isAdSenseConfigured()) return null;
  return process.env.NEXT_PUBLIC_ADSENSE_CLIENT!.trim();
}

export function getAdSlotId(placement: AdPlacement): string | null {
  if (!isAdSenseConfigured()) return null;

  const map: Record<AdPlacement, string | undefined> = {
    homepage: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOMEPAGE,
    tools: process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOOLS,
    templates: process.env.NEXT_PUBLIC_ADSENSE_SLOT_TEMPLATES,
    dashboard_free: process.env.NEXT_PUBLIC_ADSENSE_SLOT_DASHBOARD,
    resources: process.env.NEXT_PUBLIC_ADSENSE_SLOT_RESOURCES,
  };

  const slot = map[placement]?.trim();
  return slot || null;
}

/**
 * Whether an ad may render for this viewer + placement.
 * Anonymous / free / expired → eligible when configured.
 * Active premium (adFree) → never.
 */
export function canShowAd(
  placement: AdPlacement,
  profile: ProfileLike | null | undefined
): boolean {
  if (!ALLOWED_PLACEMENTS.has(placement)) return false;
  if (!isAdSenseConfigured()) return false;
  if (!getAdSlotId(placement)) return false;
  return shouldShowAds(profile);
}
