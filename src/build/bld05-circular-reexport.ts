// [ERR-BLD-05] Build Error: Conflicting star re-exports for 'sharedValue'
// Fixed by explicitly re-exporting with aliases to resolve ambiguity
export { sharedValue as sharedValueA } from "./bld05-part-a";
export { sharedValue as sharedValueB } from "./bld05-part-b";
