import { LEGAL_SITE_URL } from "@/src/lib/legal";
import { getSiteUrl } from "@/src/lib/site-url";

/**
 * IndexNow (Bing, Yandex, Seznam, Naver). Not the Google Indexing API.
 * The key is public by design: it is served at /<key>.txt to prove ownership.
 */
export const INDEXNOW_KEY = "3a14a79093aaf5edd5f4791095ea92f6";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const PRODUCTION_HOST = new URL(LEGAL_SITE_URL).host;

export function buildIndexNowPayload(siteUrl: string, paths: string[]) {
  const base = siteUrl.replace(/\/$/, "");
  const host = new URL(base).host;
  const urlList = Array.from(
    new Set(paths.map((p) => (p.startsWith("http") ? p : `${base}${p.startsWith("/") ? p : `/${p}`}`))),
  ).filter((u) => new URL(u).host === host);
  return {
    host,
    key: INDEXNOW_KEY,
    keyLocation: `${base}/${INDEXNOW_KEY}.txt`,
    urlList,
  };
}

/** Only production deployments ping, so previews and local runs never submit URLs. */
export function shouldPingIndexNow(siteUrl: string, env = process.env): boolean {
  if (env.NODE_ENV !== "production") return false;
  if (env.VERCEL_ENV && env.VERCEL_ENV !== "production") return false;
  try {
    const host = new URL(siteUrl).host;
    return host === PRODUCTION_HOST;
  } catch {
    return false;
  }
}

/** Fire-and-forget; never throws. Call from `after()` so it doesn't slow the response. */
export async function pingIndexNow(paths: string[]): Promise<void> {
  const siteUrl = getSiteUrl();
  if (!paths.length || !shouldPingIndexNow(siteUrl)) return;
  const payload = buildIndexNowPayload(siteUrl, paths);
  if (!payload.urlList.length) return;
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok && res.status !== 202) {
      console.warn("IndexNow ping failed", res.status);
    }
  } catch (e) {
    console.warn("IndexNow ping error", e);
  }
}
