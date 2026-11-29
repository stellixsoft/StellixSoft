import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildIndexNowPayload, INDEXNOW_KEY, shouldPingIndexNow } from "../src/lib/indexnow";

test("key file in public/ matches the key", () => {
  assert.equal(readFileSync(`public/${INDEXNOW_KEY}.txt`, "utf8").trim(), INDEXNOW_KEY);
});

test("payload uses absolute same-host URLs, deduped", () => {
  const p = buildIndexNowPayload("https://stellixsoft.com/", [
    "/blog/a",
    "blog/a",
    "https://stellixsoft.com/blog",
    "https://evil.example/x",
  ]);
  assert.equal(p.host, "stellixsoft.com");
  assert.equal(p.keyLocation, `https://stellixsoft.com/${INDEXNOW_KEY}.txt`);
  assert.deepEqual(p.urlList, ["https://stellixsoft.com/blog/a", "https://stellixsoft.com/blog"]);
});

test("only production on the real host pings", () => {
  assert.equal(shouldPingIndexNow("https://stellixsoft.com", { NODE_ENV: "production", VERCEL_ENV: "production" }), true);
  assert.equal(shouldPingIndexNow("https://stellixsoft.com", { NODE_ENV: "production", VERCEL_ENV: "preview" }), false);
  assert.equal(shouldPingIndexNow("https://stellixsoft.com", { NODE_ENV: "development" }), false);
  assert.equal(shouldPingIndexNow("https://my-preview.vercel.app", { NODE_ENV: "production" }), false);
});
