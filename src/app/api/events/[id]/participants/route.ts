/**
 * GET /api/events/[id]/participants — list registrants for one event.
 * Only the owning organisation can see this. CSV export is generated
 * in the browser from this same data (see participants page).
 */
import { NextRequest, NextResponse } from "next/server";
import { readDb } from "@/lib/db";
import { getCurrentOrg } from "@/lib/auth";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const db = readDb();
  const org = getCurrentOrg(db);
  if (!org) return NextResponse.json({ error: "Not logged in." }, { status: 401 });
  const event = db.events.find((e) => e.id === params.id && e.orgId === org.id);
  if (!event) return NextResponse.json({ error: "Event not found." }, { status: 404 });
  const participants = db.participants
    .filter((p) => p.eventId === event.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt)); // newest first
  return NextResponse.json({ event, participants });
}
