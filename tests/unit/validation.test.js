import test from "node:test";
import assert from "node:assert/strict";
import { calculateDiscount } from "../../src/unit/validationUtils.js";

// [ERR-UNIT-04] Expected 80, receives 120
test("subtracts percentage discount from price", () => {
  assert.equal(calculateDiscount(100, 20), 80);
});
