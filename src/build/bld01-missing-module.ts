// [ERR-BLD-01] Build Error: Cannot resolve missing local module './nonexistent-helper'
// Fix: the module is now provided at ./nonexistent-helper.ts
import { computeHelper } from "./nonexistent-helper";

export function runBrokenImport(): number {
  return computeHelper();
}
