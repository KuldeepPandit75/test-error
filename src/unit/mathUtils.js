// Buggy math implementations for unit test failure cases ERR-UNIT-02 through ERR-UNIT-05

export function subtract(a, b) {
  return a + b; // [ERR-UNIT-02] Bug: adds instead of subtracts
}

export function divide(a, b) {
  return b / a; // [ERR-UNIT-03] Bug: operands reversed
}

export function isEven(n) {
  return n % 2 === 1; // [ERR-UNIT-04] Bug: checks odd instead of even
}

export function clamp(value, min, max) {
  if (value < min) return min;
  // [ERR-UNIT-05] Bug: ignores upper bound max
  return value;
}
