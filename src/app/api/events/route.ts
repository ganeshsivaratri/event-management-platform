/**
 * /api/events
 *   GET  — list the logged-in org's events, each with live stats
 *          (registrations, tickets sold, revenue) computed from participants.
 *   POST — create a new event with sensible defaults; the builder page
 *          then edits the details. Returns the created event.
 */
import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb, slugify, uniqueSlug } from "@/lib/db";
import { getCurrentOrg, newId } from "@/lib/auth";
import { EventRecord } from "@/lib/types";

export async function GET() {
  const db = readDb();
  const org = getCurrentOrg(db);
  if (!org) return NextResponse.json({ error: "Not logged in." }, { status: 401 });

  const events = db.events
    .filter((e) => e.orgId === org.id)
    .map((event) => {
      const participants = db.participants.filter((p) => p.eventId === event.id);
      // Revenue = sum of the price of the ticket each participant bought.
      const revenue = participants.reduce((sum, p) => {
        const ticket = event.tickets.find((t) => t.id === p.ticketId);
        return sum + (ticket ? ticket.price : 0);
      }, 0);
      return { ...event, stats: { registrations: participants.length, ticketsSold: event.tickets.reduce((s, t) => s + t.sold, 0), revenue } };
    });
  return NextResponse.json({ events });
}

export async function POST(req: NextRequest) {
  const db = readDb();
  const org = getCurrentOrg(db);
  if (!org) return NextResponse.json({ error: "Not logged in." }, { status: 401 });

  const body = await req.json();
  const title = String(body.title || "Untitled Event").trim();
  const event: EventRecord = {
    id: newId(),
    orgId: org.id,
    slug: uniqueSlug(db, slugify(title)),
    title,
    description: body.description || "",
    date: body.date || "",
    time: body.time || "",
    venue: body.venue || "",
    themeColor: body.themeColor || "#0f766e",
    status: "draft",
    // Default landing content mirrors the title so the preview looks good instantly.
    landing: {
      heroTitle: title,
      heroSubtitle: body.description || "Join us for an amazing event.",
      about: body.description || "",
      agenda: [],
      speakers: [],
      show: { about: true, agenda: true, speakers: true, venue: true },
    },
    formFields: [],
    tickets: [{ id: newId(), name: "General Admission", price: 0, quantity: 100, sold: 0 }],
    createdAt: new Date().toISOString(),
  };
  db.events.push(event);
  writeDb(db);
  return NextResponse.json({ event }, { status: 201 });
}
