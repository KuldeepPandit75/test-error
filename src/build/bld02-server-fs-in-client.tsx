"use client";

// [ERR-BLD-02] Build Error (Medium-Hard): Importing Node.js built-in 'fs' inside a Client Component
import fs from "fs";

export function ClientFileViewer() {
  const content = fs.readFileSync("./README.md", "utf8");
  return <pre>{content}</pre>;
}
