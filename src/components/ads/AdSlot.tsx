"use client";

import { useEffect, useRef, useState } from "react";
import { canShowAd, getAdSenseClient, getAdSlotId, type AdPlacement } from "@/lib/ads";
import { createClient } from "@/lib/supabase/client";
import type { ProfileLike } from "@/lib/subscription";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdSlotProps {
  placement: AdPlacement;
  /**
   * Verified subscription profile when available (e.g. dashboard).
   * Omit on public pages — AdSlot loads plan status from the backend.
   */
  profile?: ProfileLike | null;
  className?: string;
  label?: string;
}

type AdViewerState =
  | { status: "pending" }
  | { status: "ready"; profile: ProfileLike | null };

/**
 * Renders a single AdSense unit when:
 * - publisher + slot env vars are set
 * - placement is allowed
 * - viewer is not an active ad-free subscriber
 *
 * Remains a no-op until AdSense approval / slot configuration is ready.
 * Never place this in the resume editor, checkout, or download flows.
 */
export function AdSlot({
  placement,
  profile: profileProp,
  className = "",
  label = "Advertisement",
}: AdSlotProps) {
  const pushedRef = useRef(false);
  const client = getAdSenseClient();
  const slot = getAdSlotId(placement);
  const [viewer, setViewer] = useState<AdViewerState>(() =>
    profileProp !== undefined
      ? { status: "ready", profile: profileProp }
      : { status: "pending" }
  );

  useEffect(() => {
    if (profileProp !== undefined) {
      setViewer({ status: "ready", profile: profileProp });
      return;
    }

    let cancelled = false;

    const resolveViewer = async () => {
      try {
        const supabase = createClient();
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!session?.user) {
          if (!cancelled) setViewer({ status: "ready", profile: null });
          return;
        }

        const { data } = await supabase
          .from("profiles")
          .select("plan, plan_expires_at")
          .eq("id", session.user.id)
          .maybeSingle();

        if (!cancelled) {
          setViewer({
            status: "ready",
            profile: (data as ProfileLike | null) ?? null,
          });
        }
      } catch {
        if (!cancelled) setViewer({ status: "ready", profile: null });
      }
    };

    void resolveViewer();
    return () => {
      cancelled = true;
    };
  }, [profileProp]);

  const visible =
    viewer.status === "ready" && canShowAd(placement, viewer.profile);

  useEffect(() => {
    if (!visible || !client || !slot || pushedRef.current) return;

    const existing =
      document.querySelector(`script[data-rk-adsense="1"]`) ||
      document.querySelector(
        'script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]'
      );

    if (!existing) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
      script.crossOrigin = "anonymous";
      script.dataset.rkAdsense = "1";
      document.head.appendChild(script);
    }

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
