import { GoogleGenerativeAIFetchError } from "@google/generative-ai";

const RETRY_AFTER_SECONDS = /Please retry in ([\d.]+)\s*s/i;

function sleep(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

function parseRetryAfterMs(message: string): number | null {
  const m = message.match(RETRY_AFTER_SECONDS);
  if (!m) return null;
  const sec = Number.parseFloat(m[1]);
  if (!Number.isFinite(sec) || sec < 0) return null;
  return Math.ceil(sec * 1000);
}

function isRateLimitedError(error: unknown): boolean {
  if (error instanceof GoogleGenerativeAIFetchError && error.status === 429) {
    return true;
  }
  const msg = error instanceof Error ? error.message : String(error);
  return msg.includes("[429") || msg.includes("Too Many Requests");
}

/**
 * Retries on Gemini HTTP 429. Uses server "Please retry in Xs" when present, else exponential backoff.
 */
export async function runWithGeminiRetry<T>(
  operation: () => Promise<T>,
  options?: { maxAttempts?: number; maxDelayMs?: number }
): Promise<T> {
  const maxAttempts = options?.maxAttempts ?? 5;
  const maxDelayMs = options?.maxDelayMs ?? 90_000;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await operation();
    } catch (e: unknown) {
      lastError = e;
      if (!isRateLimitedError(e) || attempt === maxAttempts) {
        throw e;
      }
      const msg = e instanceof Error ? e.message : String(e);
      let delay =
        parseRetryAfterMs(msg) ?? Math.min(2500 * 2 ** (attempt - 1), 45_000);
      delay = Math.min(delay + Math.floor(Math.random() * 800), maxDelayMs);
      await sleep(delay);
    }
  }

  throw lastError;
}
