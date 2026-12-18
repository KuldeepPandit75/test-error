// Buggy math implementations for unit test failure cases ERR-UNIT-02 through ERR-UNIT-05

export function subtract(a, b) {
  return a - b;
}

export function divide(a, b) {
  return a / b;
}

export function isEven(n) {
  return n % 2 === 0;
}

export function clamp(value, min, max) {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}
