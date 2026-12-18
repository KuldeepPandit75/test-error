// [ERR-DEP-08] Dependency Error: Importing a non-existent named export from installed package 'react'
// FIX: `react` does not export `useNonExistentHook`. The hook is now implemented
// locally on top of the real `useState` export, preserving the original public API.
import { useState } from "react";

export function useNonExistentHook<T>(initialValue: T): [T, (next: T) => void] {
  return useState<T>(initialValue);
}

export function useBrokenDependencyHook<T>(initialValue?: T) {
  return useNonExistentHook<T | undefined>(initialValue);
}
