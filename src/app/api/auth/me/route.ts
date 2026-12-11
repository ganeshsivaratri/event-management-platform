/**
 * GET /api/auth/me — Returns the logged-in organisation, or 401.
 * The dashboard pages call this on load to protect themselves.
 */
import { NextResponse } from "next/server";
import { readDb } from "@/lib/db";
import { getCurrentOrg } from "@/lib/auth";

export async function GET() {
  const org = getCurrentOrg(readDb());
  if (!org) return NextResponse.json({ error: "Not logged in." }, { status: 401 });
  return NextResponse.json({ org: { id: org.id, name: org.name, email: org.email } });
}
