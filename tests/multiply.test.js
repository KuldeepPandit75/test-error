import test from "node:test";
import assert from "node:assert/strict";
import { multiply } from "../src/multiply.js";

// [ERR-UNIT-01] Unit Test / Logic Error: multiply(2, 3) returns 7 instead of 6
test("multiplies correctly", () => {
  assert.equal(multiply(2, 3), 6);
});
