/**
 * GET /api/public/[slug] — public event data for the shareable page /e/[slug].
 * No login needed. Only PUBLISHED events are returned; drafts stay private.
 */
import { NextRequest, NextResponse } from "next/server";
import { readDb } from "@/lib/db";

export async function GET(_req: NextRequest, { params }: { params: { slug: string } }) {
  const db = readDb();
  const event = db.events.find((e) => e.slug === params.slug && e.status === "published");
  if (!event) return NextResponse.json({ error: "Event not found or not published yet." }, { status: 404 });
  return NextResponse.json({ event });
}
