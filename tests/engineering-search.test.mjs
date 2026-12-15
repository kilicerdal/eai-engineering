import test from "node:test";
import assert from "node:assert/strict";
import { loadStudyModule } from "./load-study-module.mjs";

const { searchStudio } = loadStudyModule("engineering-search");
const items = [
  { title: "Evidence guide", type: "Guide", description: "Review a retry", keywords: "checkout" },
  { title: "Checkout retry", type: "Case", description: "Compare evidence", keywords: "idempotency" },
  { title: "Café review", type: "Guide", description: "Read an evidence record", keywords: "" },
];

test("studio search matches words across fields in any order and ranks title matches first", () => {
  assert.deepEqual(searchStudio(items, "retry checkout").map(item => item.title), ["Checkout retry", "Evidence guide"]);
  assert.deepEqual(searchStudio(items, "idempotency: checkout").map(item => item.title), ["Checkout retry"]);
});

test("studio search folds accents and ignores punctuation-only or unmatched queries", () => {
  assert.deepEqual(searchStudio(items, "CAFE").map(item => item.title), ["Café review"]);
  assert.deepEqual(searchStudio(items, "---"), []);
  assert.deepEqual(searchStudio(items, "retry nonexistent"), []);
});
