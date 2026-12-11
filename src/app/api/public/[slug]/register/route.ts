/**
 * POST /api/public/[slug]/register — a participant registers for an event.
 * No account needed. Checks: event is published, name/email present,
 * chosen ticket exists and still has quantity left. On success the
 * ticket's "sold" count increases and a confirmation code is returned.
 */
import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import { newId } from "@/lib/auth";

export async function POST(req: NextRequest, { params }: { params: { slug: string } }) {
  const db = readDb();
  const event = db.events.find((e) => e.slug === params.slug && e.status === "published");
  if (!event) return NextResponse.json({ error: "Event not found or not published yet." }, { status: 404 });

  const { name, email, ticketId, answers } = await req.json();
  if (!name || !email || !String(email).includes("@")) {
    return NextResponse.json({ error: "Name and a valid email are required." }, { status: 400 });
  }
  // Validate required custom fields on the server too (browser checks can be bypassed).
  for (const field of event.formFields) {
    if (field.required && field.type !== "checkbox" && !answers?.[field.id]) {
      return NextResponse.json({ error: `"${field.label}" is required.` }, { status: 400 });
    }
  }
  const ticket = event.tickets.find((t) => t.id === ticketId) || event.tickets[0];
  if (!ticket) return NextResponse.json({ error: "No tickets available." }, { status: 400 });
  if (ticket.sold >= ticket.quantity) {
    return NextResponse.json({ error: `Sorry, "${ticket.name}" tickets are sold out.` }, { status: 409 });
  }
  // Prevent the same email registering twice for the same event.
  if (db.participants.some((p) => p.eventId === event.id && p.email.toLowerCase() === String(email).toLowerCase())) {
    return NextResponse.json({ error: "This email is already registered for this event." }, { status: 409 });
  }

  ticket.sold += 1; // decrement available quantity
  const participant = {
    id: newId(),
    eventId: event.id,
    name,
    email,
    ticketId: ticket.id,
    ticketName: ticket.name,
    answers: answers || {},
    code: `EVT-${Math.floor(1000 + Math.random() * 9000)}`,
    createdAt: new Date().toISOString(),
  };
  db.participants.push(participant);
  writeDb(db);
  return NextResponse.json({ participant, eventTitle: event.title, date: event.date, time: event.time, venue: event.venue }, { status: 201 });
}
