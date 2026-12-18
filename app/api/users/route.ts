import { NextRequest, NextResponse } from "next/server";

// Reference API route for integration contract mismatches
export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization");
  if (!auth || !auth.startsWith("Bearer ")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ data: { items: [{ id: 1, firstName: "Ada", lastName: "Lovelace" }] } });
}

export async function POST(req: NextRequest) {
  const contentType = req.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ error: "Unsupported Media Type" }, { status: 415 });
  }
  const body = (await req.json()) as { firstName?: string; lastName?: string };
  if (!body.firstName || !body.lastName) {
    return NextResponse.json({ error: "firstName and lastName are required" }, { status: 400 });
  }
  return NextResponse.json({ created: true, user: body }, { status: 201 });
}
