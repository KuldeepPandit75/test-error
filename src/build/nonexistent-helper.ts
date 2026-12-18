// [ERR-BLD-01] Fix: the local module './nonexistent-helper' was missing.
// Provide the module so that `import { computeHelper } from "./nonexistent-helper"` resolves.

export function computeHelper(): number {
  return 42;
}

export default computeHelper;
