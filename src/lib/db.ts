/**
 * db.ts — The data layer.
 *
 * Instead of an external database, all data lives in one JSON file
 * (data/db.json). This gives zero-setup running: `npm install && npm run dev`.
 * Every API route reads the file, changes the object in memory, and writes it
 * back. The functions below hide the file details, so swapping this module for
 * Supabase/Postgres later means changing only this file (see README).
 */
import fs from "fs";
import path from "path";
import { Database, EventRecord, Participant } from "./types";
import { hashPassword, newId } from "./auth";

// Absolute path to the JSON file, relative to where the app is started.
const DB_PATH = path.join(process.cwd(), "data", "db.json");

// In-memory copy of the database. On a normal computer the JSON file is the
// real storage and this is just a cache. On serverless hosting (Vercel) the
// file system is read-only, so the file write fails — then this in-memory
// copy keeps the app working for that server instance (data resets when the
// instance restarts, which is fine for a demo).
let memoryDb: Database | null = null;

/**
 * Reads the whole database. If the file does not exist yet (first run),
 * it creates the file with demo seed data and returns that.
 */
export function readDb(): Database {
  // Already loaded in this server instance? Return the same object so every
  // API route sees the latest changes.
  if (memoryDb) return memoryDb;
  try {
    if (fs.existsSync(DB_PATH)) {
      const raw = fs.readFileSync(DB_PATH, "utf-8");
      memoryDb = JSON.parse(raw) as Database;
      return memoryDb;
    }
  } catch {
    // File unreadable (e.g. read-only hosting) — fall through to seed data.
  }
  const seed = buildSeed();
  writeDb(seed);
  return seed;
}

/** Writes the whole database back to disk (pretty-printed for easy reading). */
export function writeDb(db: Database): void {
  // Always update the in-memory copy first, so the app works even when the
  // disk write below is not allowed.
  memoryDb = db;
  try {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
  } catch {
    // Read-only file system (serverless hosting): keep data in memory only.
  }
}

/** Turns a title into a URL-safe slug, e.g. "Tech Summit 2027!" -> "tech-summit-2027". */
export function slugify(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "event";
}

/** Makes sure a slug is unique by adding -2, -3, ... when needed. */
export function uniqueSlug(db: Database, base: string, ignoreEventId?: string): string {
  let slug = base;
  let counter = 2;
  while (db.events.some((e) => e.slug === slug && e.id !== ignoreEventId)) {
    slug = `${base}-${counter}`;
    counter++;
  }
  return slug;
}

/**
 * Demo data created on first run, so the reviewer can log in immediately:
 *   email: demo@addon.test   password: demo1234
 * One published event (with agenda, speakers, tickets, custom fields and
 * 8 participants) and one draft event.
 */
function buildSeed(): Database {
  const { hash, salt } = hashPassword("demo1234");
  const orgId = newId();
  const now = new Date().toISOString();

  const publishedEvent: EventRecord = {
    id: newId(),
    orgId,
    slug: "tech-summit-2027",
    title: "Tech Summit 2027",
    description: "A one-day summit on building real software products.",
    date: "2027-01-18",
    time: "10:00 AM",
    venue: "Innovation Hall, Hyderabad",
    themeColor: "#0f766e",
    status: "published",
    landing: {
      heroTitle: "Tech Summit 2027",
      heroSubtitle: "Learn. Build. Ship real products with industry mentors.",
      about:
        "Tech Summit 2027 brings students and working developers together for one full day of talks, live demos and networking. You will learn how real products are planned, built and launched.",
      agenda: [
        { id: newId(), time: "10:00 AM", title: "Opening Keynote", description: "The future of product building" },
        { id: newId(), time: "11:30 AM", title: "Full-Stack Workshop", description: "Build and deploy a web app live" },
        { id: newId(), time: "02:00 PM", title: "Startup Panel", description: "Founders share their journey" },
        { id: newId(), time: "04:00 PM", title: "Networking & Closing", description: "Meet mentors and teams" },
      ],
      speakers: [
        { id: newId(), name: "Ananya Rao", role: "Senior Software Engineer" },
        { id: newId(), name: "Ravi Kumar", role: "Startup Founder" },
        { id: newId(), name: "Meera Shah", role: "Product Manager" },
      ],
      show: { about: true, agenda: true, speakers: true, venue: true },
    },
    formFields: [
      { id: "field-college", label: "College / Company", type: "text", required: true },
      { id: "field-phone", label: "Phone Number", type: "phone", required: true },
      { id: "field-track", label: "Preferred Track", type: "select", required: true, options: ["Web Development", "AI / ML", "Product"] },
      { id: "field-laptop", label: "I will bring my laptop", type: "checkbox", required: false },
    ],
    tickets: [
      { id: "ticket-early", name: "Early Bird", price: 499, quantity: 100, sold: 5 },
      { id: "ticket-regular", name: "Regular", price: 799, quantity: 200, sold: 3 },
      { id: "ticket-student", name: "Student", price: 299, quantity: 50, sold: 0 },
    ],
    createdAt: now,
  };

  const draftEvent: EventRecord = {
    id: newId(),
    orgId,
    slug: "design-workshop",
    title: "UI Design Workshop",
    description: "Hands-on workshop on clean interface design.",
    date: "2027-02-05",
    time: "02:00 PM",
    venue: "Online (Zoom)",
    themeColor: "#b45309",
    status: "draft",
    landing: {
      heroTitle: "UI Design Workshop",
      heroSubtitle: "Design interfaces people love to use.",
      about: "A practical workshop covering layout, colour and typography basics.",
      agenda: [{ id: newId(), time: "02:00 PM", title: "Design Basics", description: "Layout and spacing" }],
      speakers: [{ id: newId(), name: "Kiran Verma", role: "UI Designer" }],
      show: { about: true, agenda: true, speakers: true, venue: true },
    },
    formFields: [{ id: "field-level", label: "Experience Level", type: "select", required: true, options: ["Beginner", "Intermediate", "Advanced"] }],
    tickets: [{ id: "ticket-workshop", name: "Workshop Pass", price: 399, quantity: 60, sold: 0 }],
    createdAt: now,
  };

  // Eight demo participants for the published event.
  const names: Array<[string, string, string, string]> = [
    ["Aarav Patel", "aarav@example.com", "ticket-early", "Early Bird"],
    ["Sneha Reddy", "sneha@example.com", "ticket-early", "Early Bird"],
    ["Vikram Singh", "vikram@example.com", "ticket-regular", "Regular"],
    ["Priya Nair", "priya@example.com", "ticket-early", "Early Bird"],
    ["Rohan Gupta", "rohan@example.com", "ticket-early", "Early Bird"],
    ["Divya Menon", "divya@example.com", "ticket-regular", "Regular"],
    ["Karthik Iyer", "karthik@example.com", "ticket-early", "Early Bird"],
    ["Anjali Das", "anjali@example.com", "ticket-regular", "Regular"],
  ];
  const participants: Participant[] = names.map(([name, email, ticketId, ticketName], i) => ({
    id: newId(),
    eventId: publishedEvent.id,
    name,
    email,
    ticketId,
    ticketName,
    answers: {
      "field-college": "City Institute of Technology",
      "field-phone": `98765${43210 + i}`,
      "field-track": i % 2 === 0 ? "Web Development" : "AI / ML",
      "field-laptop": "Yes",
    },
    code: `TS27-${1001 + i}`,
    createdAt: now,
  }));

  return {
    organisations: [
      { id: orgId, name: "Addon Demo Organisation", email: "demo@addon.test", passwordHash: hash, salt, createdAt: now },
    ],
    sessions: [],
    events: [publishedEvent, draftEvent],
    participants,
  };
}
