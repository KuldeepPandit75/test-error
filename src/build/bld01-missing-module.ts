// [ERR-BLD-01] Build Error: Cannot resolve missing local module './nonexistent-helper'
function computeHelper() {
  return 42;
}

export function runBrokenImport() {
  return computeHelper();
}
