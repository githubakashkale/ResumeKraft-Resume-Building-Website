"use client";

import { useEffect, useRef } from "react";
import { canShowAd, getAdSenseClient, getAdSlotId, type AdPlacement } from "@/lib/ads";
import type { ProfileLike } from "@/lib/subscription";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdSlotProps {
  placement: AdPlacement;
  /** Pass verified subscription profile when available; omit for anonymous. */
  profile?: ProfileLike | null;
  className?: string;
  label?: string;
}

/**
 * Renders a single AdSense unit when:
 * - publisher + slot env vars are set
 * - placement is allowed
 * - viewer is not an active ad-free subscriber
 *
 * Remains a no-op until AdSense approval / configuration is ready.
 * Never place this in the resume editor, checkout, or download flows.
 */
export function AdSlot({
  placement,
  profile = null,
  className = "",
  label = "Advertisement",
}: AdSlotProps) {
  const pushedRef = useRef(false);
  const client = getAdSenseClient();
  const slot = getAdSlotId(placement);
  const visible = canShowAd(placement, profile);

  useEffect(() => {
    if (!visible || !client || !slot || pushedRef.current) return;

    const existing = document.querySelector(
      `script[data-rk-adsense="1"]`
    ) as HTMLScriptElement | null;

    const ensureScript = () => {
      if (existing) return;
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
      script.crossOrigin = "anonymous";
      script.dataset.rkAdsense = "1";
      document.head.appendChild(script);
    };

    ensureScript();

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      // Ad blockers / incomplete approval — fail silently.
    }
  }, [visible, client, slot]);

  if (!visible || !client || !slot) {
    return null;
  }

  return (
    <aside
      className={`rk-ad-slot rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 ${className}`}
      aria-label={label}
      data-ad-placement={placement}
    >
      <p className="mb-1 text-[10px] font-medium uppercase tracking-wider text-slate-400">
        {label}
      </p>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
