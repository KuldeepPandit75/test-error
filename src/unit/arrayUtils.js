// Buggy array implementations for unit test failure cases ERR-UNIT-10 through ERR-UNIT-12

export function findMax(numbers) {
  return Math.min(...numbers); // [ERR-UNIT-10] Bug: uses Math.min instead of Math.max
}

export function unique(items) {
  return [...items]; // [ERR-UNIT-11] Bug: does not deduplicate items
}

export function sumArray(numbers) {
  return numbers.reduce((acc, n) => acc + n, 1); // [ERR-UNIT-12] Bug: initial accumulator is 1 instead of 0
}
