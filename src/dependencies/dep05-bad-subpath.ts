// [ERR-DEP-05] Dependency Error: Importing an invalid subpath export from an installed package
import { missingSubpathHelper } from "next/nonexistent-subpath";

export function runSubpathHelper() {
  return missingSubpathHelper();
}
