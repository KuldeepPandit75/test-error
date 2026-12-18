// [ERR-BLD-02] Build Error: Module has no exported member 'nonExistentMathOp'
// Fix: '../unit/mathUtils.js' does not export 'nonExistentMathOp'.
// The operation is implemented locally instead of importing a non-existent member.

export function nonExistentMathOp(a: number, b: number): number {
  return a + b;
}

export function executeMathOp(): number {
  return nonExistentMathOp(2, 3);
}
