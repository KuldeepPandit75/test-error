// [ERR-BLD-02] Build Error: Module has no exported member 'nonExistentMathOp'
function nonExistentMathOp(a: number, b: number) {
  return a + b;
}

export function executeMathOp() {
  return nonExistentMathOp(2, 3);
}
