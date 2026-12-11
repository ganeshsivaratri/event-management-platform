/**
 * types.ts — Shared TypeScript types for the whole app.
 * Every other file imports these shapes, so the data model lives in ONE place.
 * If we later move to Postgres/Supabase, these types become our table columns.
 */

// An organisation that signs up and creates events.
export interface Organisation {
  id: string;
  name: string;
  email: string;
  passwordHash: string; // scrypt hash, never the plain password
  salt: string; // random salt used when hashing
  createdAt: string;
}

// A login session. The browser holds only the token (in an httpOnly cookie);
// the server looks the token up here to know who is logged in.
export interface Session {
  token: string;
  orgId: string;
  createdAt: string;
}

// One agenda row on the landing page, e.g. "10:00 AM — Keynote".
export interface AgendaItem {
  id: string;
  time: string;
  title: string;
  description: string;
}

// One speaker card on the landing page.
export interface Speaker {
  id: string;
  name: string;
  role: string;
}

// Everything the landing-page builder edits. This is stored inside the event,
// so the public page is rendered purely from this data (nothing hardcoded).
export interface LandingPage {
  heroTitle: string;
  heroSubtitle: string;
  about: string;
  agenda: AgendaItem[];
  speakers: Speaker[];
  // Show/hide toggles for each section of the public page.
  show: { about: boolean; agenda: boolean; speakers: boolean; venue: boolean };
}

// One custom registration-form field created by the organiser.
// type decides which input is rendered on the public form.
export type FieldType = "text" | "email" | "phone" | "select" | "checkbox";
export interface FormField {
  id: string;
  label: string;
  type: FieldType;
  required: boolean;
  options?: string[]; // only used when type === "select"
}

// One ticket category, e.g. "Early Bird — ₹499 — 100 total — 12 sold".
export interface TicketCategory {
  id: string;
  name: string;
  price: number; // in rupees; 0 means free
  quantity: number; // total available
  sold: number; // incremented on every registration
}

// The main event record.
export interface EventRecord {
  id: string;
  orgId: string; // owner — an org can only see/edit its own events
  slug: string; // public URL part: /e/<slug>
  title: string;
  description: string;
  date: string; // "2027-01-18"
  time: string; // "10:00 AM"
  venue: string;
  themeColor: string; // hex colour used across the public page
  status: "draft" | "published"; // only published events are public
  landing: LandingPage;
  formFields: FormField[];
  tickets: TicketCategory[];
  createdAt: string;
}

// One person who registered for an event (no account needed for them).
export interface Participant {
  id: string;
  eventId: string;
  name: string;
  email: string;
  ticketId: string;
  ticketName: string; // copied at registration time so history stays correct
  answers: Record<string, string>; // custom field id -> answer text
  code: string; // short confirmation code shown on their ticket
  createdAt: string;
}

// The full JSON database shape stored in data/db.json.
export interface Database {
  organisations: Organisation[];
  sessions: Session[];
  events: EventRecord[];
  participants: Participant[];
}
