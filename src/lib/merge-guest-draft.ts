/**
 * merge-guest-draft.ts
 *
 * After a guest user signs up / logs in, this module checks if a
 * localStorage draft exists and persists it to the Supabase `resumes`
 * table under their new user ID.
 *
 * Call `mergeGuestDraft()` once after detecting a SIGNED_IN event.
 */

import type { ResumeEditorDraft } from "@/types/resume-editor";

const DRAFT_KEY = "resumekraft-editor-draft";
const MERGED_FLAG = "resumekraft-draft-merged";

/**
 * Reads the guest draft from localStorage, sends it to the
 * `/api/resumes` endpoint, and marks it as merged so it isn't
 * sent again on subsequent page loads.
 *
 * Returns `true` if a draft was merged, `false` otherwise.
 */
export async function mergeGuestDraft(): Promise<boolean> {
  if (typeof window === "undefined") return false;

  // Don't merge twice
  if (localStorage.getItem(MERGED_FLAG)) return false;

  const raw = localStorage.getItem(DRAFT_KEY);
  if (!raw) return false;

  let draft: ResumeEditorDraft;
  try {
    draft = JSON.parse(raw) as ResumeEditorDraft;
  } catch {
    return false;
  }

  // Sanity check — only merge if there's meaningful data
  const hasContent =
    draft.data?.personal_info?.name ||
    (draft.data?.experience && draft.data.experience.length > 0) ||
    (draft.data?.education && draft.data.education.length > 0);

  if (!hasContent) return false;

  try {
    const res = await fetch("/api/resumes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: draft.title || "My Resume",
        structured_data: draft.data,
        template: draft.template,
        source: (draft as unknown as Record<string, unknown>).resumeSource ?? "manual",
      }),
    });

    if (!res.ok) {
      console.warn("[mergeGuestDraft] Server rejected draft:", await res.text());
      return false;
    }

    // Mark as merged so we don't re-upload on every auth event
    localStorage.setItem(MERGED_FLAG, "true");
    console.log("[mergeGuestDraft] Guest draft successfully saved to account.");
    return true;
  } catch (err) {
    console.error("[mergeGuestDraft] Failed to merge:", err);
    return false;
  }
}

/**
 * Call this on sign-out to reset the merged flag so a new guest
 * session can build a fresh draft.
 */
export function resetMergedFlag(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(MERGED_FLAG);
  }
}
