// [ERR-BLD-02] Build Error: Module has no exported member 'nonExistentMathOp'
import { nonExistentMathOp } from "../unit/mathUtils.js";

export function executeMathOp() {
  return nonExistentMathOp(2, 3);
}
