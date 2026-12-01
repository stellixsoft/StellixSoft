"use client";

import { useMemo } from "react";

/**
 * Renders JSON-LD from a base64 payload so the RSC flight stream does not
 * contain a second parseable copy of the schema (which Rich Results Test
 * incorrectly counts as a duplicate FAQPage/Service/etc.).
 */
export function JsonLdScript({ encoded }: { encoded: string }) {
  const html = useMemo(() => {
    try {
      const json = atob(encoded);
      return json.replace(/</g, "\\u003c");
    } catch {
      return "{}";
    }
  }, [encoded]);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
