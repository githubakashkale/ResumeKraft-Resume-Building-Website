import { createBrowserClient } from "@supabase/ssr";

function getValidUrl(value: string | undefined) {
  if (!value) return "https://placeholder.supabase.co";
  try {
    const url = new URL(value);
    if (url.protocol === "http:" || url.protocol === "https:") return value;
  } catch {
    return "https://placeholder.supabase.co";
  }
  return "https://placeholder.supabase.co";
}

export function createClient() {
  const supabaseUrl = getValidUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";

  return createBrowserClient(
    supabaseUrl,
    supabaseAnonKey
  );
}
