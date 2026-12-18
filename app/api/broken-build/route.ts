import { NextResponse } from "next/server";

// [ERR-BLD-08] Build Error: Invalid non-HTTP-method export in Next.js App Router route.ts
export function invalidRouteHelper() {
  return "not allowed as a route export";
}

export async function GET() {
  return NextResponse.json({ ok: true });
}
