import { JsonLdScript } from "@/src/components/seo/json-ld-script";

/** Base64-encode schema JSON for safe passage through the RSC flight payload. */
export function encodeJsonLd(data: object): string {
  return Buffer.from(JSON.stringify(data), "utf8").toString("base64");
}

/**
 * Emits a single application/ld+json script.
 * Pass `encoded={encodeJsonLd(data)}` (not the raw object) so Next.js does not
 * also serialize a parseable FAQPage/Service blob into `__next_f` flight data.
 */
export function JsonLd({ encoded }: { encoded: string }) {
  return <JsonLdScript encoded={encoded} />;
}
