import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({ ok: true, service: "openclaw-fresh", status: "healthy" });
}
