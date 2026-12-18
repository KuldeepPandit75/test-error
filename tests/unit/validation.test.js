import { isValidEmail, calculateDiscount, formatCurrency } from "../../src/unit/validationUtils.js";

// [ERR-UNIT-13] Expected false, receives true
test("rejects malformed email addresses", () => {
  expect(isValidEmail("invalid-email")).toBe(false);
});

// [ERR-UNIT-14] Expected 80, receives 120
test("subtracts percentage discount from price", () => {
  expect(calculateDiscount(100, 20)).toBe(80);
});

// [ERR-UNIT-15] Expected "$19.50", receives "$19.5"
test("formats currency to two decimal places", () => {
  expect(formatCurrency(19.5)).toBe("$19.50");
});
