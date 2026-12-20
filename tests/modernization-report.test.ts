import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildModernizationReport,
  defaultAssessment,
  parseAssessment,
} from "../src/lib/tools/modernization";

test("parseAssessment accepts valid answers only", () => {
  assert.deepEqual(parseAssessment(JSON.stringify(defaultAssessment)), defaultAssessment);
  assert.equal(parseAssessment("not json"), null);
  assert.equal(parseAssessment(JSON.stringify({ ...defaultAssessment, stack: 99 })), null);
  assert.equal(parseAssessment(JSON.stringify({ ...defaultAssessment, age: "1" })), null);
  const { tests: _omit, ...missing } = defaultAssessment;
  assert.equal(parseAssessment(JSON.stringify(missing)), null);
});

test("report is built only from option labels and computed results", () => {
  const injected = JSON.stringify({ ...defaultAssessment, note: "<script>alert(1)</script>" });
  const answers = parseAssessment(injected);
  assert.ok(answers);
  const report = buildModernizationReport(answers);
  assert.ok(report.startsWith("Stellix Soft — .NET modernization planning report"));
  assert.ok(report.includes("Suggested approach:"));
  assert.ok(!report.includes("<script>"));
});
