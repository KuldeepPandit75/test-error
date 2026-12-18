// [ERR-UNIT-03] Logic Error: initial accumulator is 1 instead of 0
export function sumArray(numbers) {
  return numbers.reduce((acc, n) => acc + n, 1);
}
