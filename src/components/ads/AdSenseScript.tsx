import Script from "next/script";
import { getAdSenseClient } from "@/lib/ads";

/**
 * Loads the AdSense client script for site verification / approved units.
 * Does not enable Auto ads — only manual AdSlot placements render inventory.
 * No-op until NEXT_PUBLIC_ADSENSE_CLIENT is set to a real ca-pub- ID.
 */
export function AdSenseScript() {
  const client = getAdSenseClient();
  if (!client) return null;

  return (
    <Script
      id="rk-adsense"
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
      data-rk-adsense="1"
    />
  );
}
