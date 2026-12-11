/**
 * POST /api/auth/signup — Create a new organisation account.
 * Body: { name, email, password }. On success the user is logged in
 * immediately (session cookie set) and the org profile is returned.
 */
import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import { hashPassword, newId, createSession, SESSION_COOKIE, sessionCookieOptions } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { name, email, password } = await req.json();
  // Basic validation — never trust input from the browser.
  if (!name || !email || !password || password.length < 6) {
    return NextResponse.json({ error: "Name, email and a 6+ character password are required." }, { status: 400 });
  }
  const db = readDb();
  const cleanEmail = String(email).trim().toLowerCase();
  if (db.organisations.some((o) => o.email === cleanEmail)) {
    return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
  }
  const { hash, salt } = hashPassword(password);
  const org = { id: newId(), name, email: cleanEmail, passwordHash: hash, salt, createdAt: new Date().toISOString() };
  db.organisations.push(org);
  const token = createSession(db, org.id);
  writeDb(db);
  const res = NextResponse.json({ org: { id: org.id, name: org.name, email: org.email } });
  res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions);
  return res;
}
