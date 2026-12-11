/**
 * auth.ts — Password hashing and session helpers.
 *
 * Passwords are never stored in plain text. We use Node's built-in scrypt
 * (a slow, salted hash designed for passwords) from the `crypto` module,
 * so no extra dependency is needed.
 *
 * Sessions: on login we create a random token, store it in the JSON db,
 * and send it to the browser as an httpOnly cookie (JavaScript on the page
 * cannot read it, which protects against XSS stealing the session).
 */
import crypto from "crypto";
import { cookies } from "next/headers";
import { Database, Organisation } from "./types";

/** Creates a unique id like "m3k9x2ab-9f..." using time + randomness. */
export function newId(): string {
  return `${Date.now().toString(36)}-${crypto.randomBytes(6).toString("hex")}`;
}

/** Hashes a password with a fresh random salt. Returns both for storage. */
export function hashPassword(password: string): { hash: string; salt: string } {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return { hash, salt };
}

/** Checks a login attempt by re-hashing with the stored salt and comparing. */
export function verifyPassword(password: string, salt: string, expectedHash: string): boolean {
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  // timingSafeEqual avoids leaking information through response timing.
  return crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(expectedHash));
}

export const SESSION_COOKIE = "session_token";

/**
 * Reads the session cookie and returns the logged-in organisation,
 * or null if there is no valid session. Used by every protected API route.
 */
export function getCurrentOrg(db: Database): Organisation | null {
  const token = cookies().get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const session = db.sessions.find((s) => s.token === token);
  if (!session) return null;
  return db.organisations.find((o) => o.id === session.orgId) || null;
}

/** Creates a session record + cookie for a freshly logged-in organisation. */
export function createSession(db: Database, orgId: string): string {
  const token = crypto.randomBytes(32).toString("hex");
  db.sessions.push({ token, orgId, createdAt: new Date().toISOString() });
  return token;
}

/** Cookie options shared by login/signup (7-day expiry, httpOnly). */
export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 24 * 7,
};
