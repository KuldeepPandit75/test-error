import { subtract, divide, isEven, clamp } from "../../src/unit/mathUtils.js";

// [ERR-UNIT-02] Expected 6, receives 14
test("subtracts two numbers correctly", () => {
  expect(subtract(10, 4)).toBe(6);
});

// [ERR-UNIT-03] Expected 5, receives 0.2
test("divides two numbers correctly", () => {
  expect(divide(10, 2)).toBe(5);
});

// [ERR-UNIT-04] Expected true, receives false
test("identifies even numbers", () => {
  expect(isEven(4)).toBe(true);
});

// [ERR-UNIT-05] Expected 10, receives 15
test("clamps value to upper bound", () => {
  expect(clamp(15, 0, 10)).toBe(10);
});
