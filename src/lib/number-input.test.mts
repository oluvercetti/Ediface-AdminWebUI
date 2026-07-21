import assert from "node:assert/strict";
import test from "node:test";
import {
  formatWholeNumberInput,
  parseWholeNumberInput,
} from "./number-input.ts";

test("formats whole numbers with thousands separators", () => {
  assert.equal(formatWholeNumberInput(1_000_000), "1,000,000");
  assert.equal(formatWholeNumberInput("1,234,567"), "1,234,567");
});

test("keeps empty input empty", () => {
  assert.equal(formatWholeNumberInput(undefined), "");
  assert.equal(parseWholeNumberInput(""), undefined);
});

test("parses formatted input to an unformatted number", () => {
  assert.equal(parseWholeNumberInput("1,234,567"), 1_234_567);
});
