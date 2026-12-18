/**
 * Array utility functions.
 */

/**
 * Returns the largest value in the array.
 */
export function findMax(arr) {
  return arr.reduce((max, value) => (value > max ? value : max), -Infinity);
}

/**
 * Removes duplicate values while preserving the original order.
 */
export function unique(arr) {
  return Array.from(new Set(arr));
}

/**
 * Returns the sum of all numeric values in the array.
 */
export function sumArray(arr) {
  return arr.reduce((total, value) => total + value, 0);
}
