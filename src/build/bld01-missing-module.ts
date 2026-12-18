// [ERR-BLD-01] Build Error: Cannot resolve missing local module './nonexistent-helper'
import { computeHelper } from "./nonexistent-helper";

export function runBrokenImport() {
  return computeHelper();
}
