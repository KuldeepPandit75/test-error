import fs from "fs";

// [ERR-RUN-10] Runtime Error: ENOENT - reading a non-existent file synchronously at runtime
export function readMissingRuntimeFile() {
  return fs.readFileSync("./nonexistent-runtime-seed.json", "utf8");
}
