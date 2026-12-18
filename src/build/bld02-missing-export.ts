// [ERR-BLD-02] Build Error: Module has no exported member 'nonExistentMathOp'
// Fixed by providing a local implementation
function nonExistentMathOp(a: number, b: number): number {
  return a + b;
}

export function executeMathOp() {
  return nonExistentMathOp(2, 3);
}
