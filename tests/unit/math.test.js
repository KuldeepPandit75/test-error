import test from "node:test";
import assert from "node:assert/strict";
import { clamp } from "../../src/unit/mathUtils.js";

// [ERR-UNIT-02] Expected 10, receives 15
test("clamps value to upper bound", () => {
  assert.equal(clamp(15, 0, 10), 10);
});
