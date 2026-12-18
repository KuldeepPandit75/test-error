import { multiply } from "../src/multiply.js";

// [ERR-UNIT-01] Unit Test Failure: multiply(2, 3) returns 7 instead of 6
test("multiplies correctly", () => {
  expect(multiply(2, 3)).toBe(6);
});
