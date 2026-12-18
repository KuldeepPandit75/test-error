// [ERR-RUN-05] Runtime Error: RangeError - Invalid array length (-5)
export function allocateNegativeArray() {
  return new Array(-5);
}
