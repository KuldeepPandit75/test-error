/**
 * Math utility functions.
 */

/**
 * Subtracts the second number from the first.
 */
export function subtract(a, b) {
  return a - b;
}

/**
 * Divides the first number by the second.
 */
export function divide(a, b) {
  return a / b;
}

/**
 * Returns true when the given number is even.
 */
export function isEven(value) {
  return value % 2 === 0;
}

/**
 * Restricts a value to the inclusive range [min, max].
 */
export function clamp(value, min, max) {
  if (value < min) {
    return min;
  }
  if (value > max) {
    return max;
  }
  return value;
}
