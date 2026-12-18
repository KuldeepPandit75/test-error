import test from "node:test";
import assert from "node:assert/strict";
import { add } from "../src/add.js";

test("adds correctly", () => {
  assert.equal(add(2, 3), 5);
});
