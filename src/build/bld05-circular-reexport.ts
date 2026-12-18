// [ERR-BLD-05] Build Error: Conflicting star re-exports for 'sharedValue'
// Fix: disambiguate by explicitly re-exporting 'sharedValue' from one of the modules.
export * from "./bld05-part-a";
export * from "./bld05-part-b";
export { sharedValue } from "./bld05-part-a";
