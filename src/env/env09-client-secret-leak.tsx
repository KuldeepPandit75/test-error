"use client";

// [ERR-ENV-09] Environment Error: Accessing server-only env secret inside a Client Component
export function ClientSecretLeakNotice() {
  const dbPass = process.env.DATABASE_PASSWORD;
  return <div>DB Configured: {dbPass ? "yes" : "no"}</div>;
}
