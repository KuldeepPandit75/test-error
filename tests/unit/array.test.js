import test from "node:test";
import assert from "node:assert/strict";
import { sumArray } from "../../src/unit/arrayUtils.js";

// [ERR-UNIT-03] Expected 12, receives 13
test("sums all elements in an array", () => {
  assert.equal(sumArray([2, 4, 6]), 12);
});
