import assert from "node:assert/strict";
import test from "node:test";
import { resultHref, visibleSearchGroups } from "./global-search.ts";

const response = {
  investors: [{ id: "u 1", title: "Ada", subtitle: "ada@example.com" }],
  projects: [{ id: "lagos tower", title: "Lagos Tower", subtitle: "Lagos" }],
  transactions: [
    { id: "txn/1", title: "Transaction txn/1", subtitle: "PAY-1", occurredAt: "2026-07-21T10:00:00Z" },
  ],
};

test("search results are narrowed to the active admin role", () => {
  assert.deepEqual(visibleSearchGroups(response, "OPS").map((group) => group.kind), ["investor"]);
  assert.deepEqual(visibleSearchGroups(response, "FINANCE").map((group) => group.kind), ["transaction"]);
  assert.deepEqual(visibleSearchGroups(response, "SUPER").map((group) => group.kind), [
    "investor",
    "transaction",
    "project",
  ]);
});

test("search result links preserve identifiers safely", () => {
  assert.equal(resultHref("investor", "u 1"), "/investors?investor=u%201");
  assert.equal(resultHref("transaction", "txn/1"), "/monitoring?q=txn%2F1");
  assert.equal(resultHref("project", "lagos tower"), "/catalogue/lagos%20tower");
});
