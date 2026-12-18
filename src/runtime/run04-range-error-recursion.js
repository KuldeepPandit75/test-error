// [ERR-RUN-04] Runtime Error: RangeError - Maximum call stack size exceeded via infinite recursion
export function infiniteRecursion(n = 0) {
  return infiniteRecursion(n + 1);
}
