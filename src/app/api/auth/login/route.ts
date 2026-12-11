/**
 * POST /api/auth/login — Log in with email + password.
 * Verifies the scrypt hash, creates a session and sets the cookie.
 */
import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import { verifyPassword, createSession, SESSION_COOKIE, sessionCookieOptions } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();
  const db = readDb();
  const org = db.organisations.find((o) => o.email === String(email || "").trim().toLowerCase());
  // Same error for "no such user" and "wrong password" so attackers
  // cannot probe which emails are registered.
  if (!org || !verifyPassword(String(password || ""), org.salt, org.passwordHash)) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }
  const token = createSession(db, org.id);
  writeDb(db);
  const res = NextResponse.json({ org: { id: org.id, name: org.name, email: org.email } });
  res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions);
  return res;
}
