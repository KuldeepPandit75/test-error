// [ERR-BLD-09] Build/Compilation Error: Re-exporting a type without 'type' modifier under isolatedModules: true
// Fix: use an explicit `export type` re-export.
export type { BuildConfigMeta } from "./bld09-types";
