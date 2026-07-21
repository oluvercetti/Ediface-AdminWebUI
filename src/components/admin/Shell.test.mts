import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("the admin header does not show a hardcoded development badge", async () => {
  const source = await readFile(new URL("./Shell.tsx", import.meta.url), "utf8");

  assert.doesNotMatch(source, />\s*Development\s*</);
});

test("the admin header renders the functional global search", async () => {
  const source = await readFile(new URL("./Shell.tsx", import.meta.url), "utf8");

  assert.match(source, /<GlobalSearch role=\{role\} \/>/);
});
