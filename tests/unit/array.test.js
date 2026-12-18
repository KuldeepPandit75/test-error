import { findMax, unique, sumArray } from "../../src/unit/arrayUtils.js";

// [ERR-UNIT-10] Expected 9, receives 1
test("finds the maximum number in an array", () => {
  expect(findMax([1, 9, 3])).toBe(9);
});

// [ERR-UNIT-11] Expected [1, 2, 3], receives [1, 1, 2, 3, 3]
test("removes duplicate elements from array", () => {
  expect(unique([1, 1, 2, 3, 3])).toEqual([1, 2, 3]);
});

// [ERR-UNIT-12] Expected 12, receives 13
test("sums all elements in an array", () => {
  expect(sumArray([2, 4, 6])).toBe(12);
});
