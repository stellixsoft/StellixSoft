/**
 * Submit URLs to IndexNow after a deploy that adds or changes static pages.
 *   npm run indexnow -- /services/dotnet-migration /services/rfid-software-development
 *   npm run indexnow -- --sitemap      (every URL in the live sitemap)
 */
import { LEGAL_SITE_URL } from "../src/lib/legal";
import { buildIndexNowPayload } from "../src/lib/indexnow";

async function main() {
  const args = process.argv.slice(2);
  let paths = args.filter((a) => !a.startsWith("--"));
  if (args.includes("--sitemap")) {
    const xml = await (await fetch(`${LEGAL_SITE_URL}/sitemap.xml`)).text();
    paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  }
  if (!paths.length) {
    console.error("Give paths or --sitemap");
    process.exit(1);
  }
  const payload = buildIndexNowPayload(LEGAL_SITE_URL, paths);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });
  console.log(`IndexNow: ${res.status} for ${payload.urlList.length} URLs`);
  if (!res.ok) process.exit(1);
}

main();
