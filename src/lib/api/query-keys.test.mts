import assert from "node:assert/strict";
import test from "node:test";
import { investorKeys } from "./query-keys.ts";

test("the investor list cannot share a cache key with a closed detail query", () => {
  assert.notDeepEqual(investorKeys.list(), investorKeys.detail(""));
});

test("investor list searches and details have stable, distinct namespaces", () => {
  assert.deepEqual(investorKeys.list("ada"), ["investors", "list", "ada"]);
  assert.deepEqual(investorKeys.detail("investor-1"), [
    "investors",
    "detail",
    "investor-1",
  ]);
});
