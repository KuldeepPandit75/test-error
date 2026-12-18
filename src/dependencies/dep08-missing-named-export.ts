// [ERR-DEP-08] Dependency Error: Importing a non-existent named export from installed package 'react'
import { useState } from "react";

export function useBrokenDependencyHook() {
  return useState(0);
}
