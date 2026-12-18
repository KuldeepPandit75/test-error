// [ERR-BLD-01] Build Error: Cannot resolve missing local module './nonexistent-helper'
// Fixed by providing a local implementation
function computeHelper() {
  return 42;
}

export function runBrokenImport() {
  return computeHelper();
}
