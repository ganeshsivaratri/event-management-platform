/**
 * /api/events/[id] — single-event operations for the owning organisation.
 *   GET    — fetch one event (builder page loads this)
 *   PUT    — save the full edited event from the builder
 *   DELETE — remove the event and its participants
 * Every handler checks ownership: an org can never touch another org's event.
 */
import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb, slugify, uniqueSlug } from "@/lib/db";
import { getCurrentOrg } from "@/lib/auth";

function findOwnedEvent(db: ReturnType<typeof readDb>, orgId: string, id: string) {
  return db.events.find((e) => e.id === id && e.orgId === orgId);
}

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const db = readDb();
  const org = getCurrentOrg(db);
  if (!org) return NextResponse.json({ error: "Not logged in." }, { status: 401 });
  const event = findOwnedEvent(db, org.id, params.id);
  if (!event) return NextResponse.json({ error: "Event not found." }, { status: 404 });
  return NextResponse.json({ event });
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const db = readDb();
  const org = getCurrentOrg(db);
  if (!org) return NextResponse.json({ error: "Not logged in." }, { status: 401 });
  const index = db.events.findIndex((e) => e.id === params.id && e.orgId === org.id);
  if (index === -1) return NextResponse.json({ error: "Event not found." }, { status: 404 });

  const body = await req.json();
  const existing = db.events[index];
  // Merge the edited fields, but never let the client change id/orgId/createdAt.
  // Ticket "sold" counts are also preserved from the server copy.
  const tickets = (body.tickets || existing.tickets).map((t: any) => {
    const old = existing.tickets.find((o) => o.id === t.id);
    return { ...t, sold: old ? old.sold : 0 };
  });
  db.events[index] = {
    ...existing,
    title: body.title ?? existing.title,
    description: body.description ?? existing.description,
    date: body.date ?? existing.date,
    time: body.time ?? existing.time,
    venue: body.venue ?? existing.venue,
    themeColor: body.themeColor ?? existing.themeColor,
    status: body.status === "published" ? "published" : "draft",
    slug: uniqueSlug(db, slugify(body.slug || existing.slug), existing.id),
    landing: body.landing ?? existing.landing,
    formFields: body.formFields ?? existing.formFields,
    tickets,
  };
  writeDb(db);
  return NextResponse.json({ event: db.events[index] });
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const db = readDb();
  const org = getCurrentOrg(db);
  if (!org) return NextResponse.json({ error: "Not logged in." }, { status: 401 });
  const event = findOwnedEvent(db, org.id, params.id);
  if (!event) return NextResponse.json({ error: "Event not found." }, { status: 404 });
  db.events = db.events.filter((e) => e.id !== params.id);
  db.participants = db.participants.filter((p) => p.eventId !== params.id);
  writeDb(db);
  return NextResponse.json({ ok: true });
}
