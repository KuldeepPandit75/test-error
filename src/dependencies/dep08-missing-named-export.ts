// [ERR-DEP-08] Dependency Error: Importing a non-existent named export from installed package 'react'
import { useNonExistentHook } from "react";

export function useBrokenDependencyHook() {
  return useNonExistentHook();
}
