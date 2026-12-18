// [ERR-DEP-05] Dependency Error: Importing an invalid subpath export from an installed package
// FIX: `next/nonexistent-subpath` is not a valid export path of the `next` package.
// The helper is now implemented locally so no invalid subpath import is required.

export function missingSubpathHelper(): string {
  return "next/nonexistent-subpath helper";
}

export function runSubpathHelper(): string {
  return missingSubpathHelper();
}
