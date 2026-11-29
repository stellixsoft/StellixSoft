import { test } from "node:test";
import assert from "node:assert/strict";
import { appendLeadToSheet, buildLeadSheetPayload } from "../src/lib/lead-sheet";

const row = {
  date: "2026-11-29 17:00",
  name: "=HYPERLINK(\"x\")",
  company: "Acme",
  email: "a@acme.com",
  source: "Contact form",
  heardFrom: "ChatGPT / AI assistant",
  need: "Migrate VB6 app",
  budget: "$25k–$50k",
  status: "new",
  notes: "New project",
};

test("payload has 12 columns in sheet order and neutralises formulas", () => {
  const p = buildLeadSheetPayload(row, "s");
  assert.equal(p.secret, "s");
  assert.equal(p.row.length, 12);
  assert.equal(p.row[1], "'=HYPERLINK(\"x\")");
  assert.equal(p.row[3], "a@acme.com");
  assert.equal(p.row[8], "new");
  assert.equal(p.row[11], "New project");
});

test("no webhook configured means no request and no throw", async () => {
  delete process.env.LEAD_SHEET_WEBHOOK_URL;
  await appendLeadToSheet(row);
});
