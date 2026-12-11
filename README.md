# EventHub — Event Management & Registration Platform

A full-stack web application where an organisation can create events, design a
public landing page for each event with a **live-preview builder**, collect
registrations through a **dynamic form** with **ticket categories**, and manage
participants with search, filtering and **CSV export**.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS**. It runs with
**zero setup** — no database server, no API keys, no environment variables.

---

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000

### Demo login

| Email | Password |
|---|---|
| `demo@addon.test` | `demo1234` |

The demo account comes pre-seeded with:

- **Tech Summit 2027** — a published event with agenda, speakers, 3 ticket
  categories, 4 custom registration fields and 8 participants.
  Public page: http://localhost:3000/e/tech-summit-2027
- **UI Design Workshop** — a draft event (not publicly visible).

You can also create your own organisation account from the Sign up page.
Demo data is created automatically on first run in `data/db.json`;
delete that file to reset everything back to the seed.

---

## Features (mapped to the assignment brief)

| # | Requirement | Status | Where |
|---|---|---|---|
| 1 | Organisation signup + login, protected dashboard | ✅ Done | `/signup`, `/login`, session cookie, `DashboardShell` guard + server-side checks on every API route |
| 2 | Dashboard with event stats (registrations, tickets sold, revenue) | ✅ Done | `/dashboard` — stat cards + per-event stats + CSS bar chart |
| 3 | Event creation (title, description, date/time, venue, theme, draft/published) | ✅ Done | `/dashboard/events/new`, Details tab in builder |
| 4 | **Landing page builder with live preview** (hero, about, agenda add/remove/reorder, speakers, theme colour, section toggles) | ✅ Done | Builder → "Landing Page Builder" tab; preview uses the same component as the public page |
| 5 | Dynamic registration form builder (text, email, phone, select, checkbox) | ✅ Done | Builder → "Registration Form" tab, with live form preview |
| 6 | Ticket categories (name, price, quantity, sold; quantity decrements) | ✅ Done | Builder → "Tickets" tab; sold-out handled on public page and server |
| 7 | Public event page + shareable link `/e/[slug]`, register without account, confirmation ticket | ✅ Done | `/e/[slug]` with ticket picker, custom fields, success ticket + QR-style visual + confirmation code |
| 8 | Participant management (table, search/filter, CSV export) | ✅ Done | `/dashboard/events/[id]/participants` |
| Bonus | Dashboard charts | ✅ Done | CSS bar chart of registrations per event |
| Bonus | Admin overview page | ⏭️ Skipped | Core + builder prioritised within the deadline |

Extra touches: duplicate-registration prevention (same email twice),
server-side validation of required fields, slug uniqueness, ownership checks
(an org can never access another org's events), responsive layout.

---

## Tech stack

- **Next.js 14 (App Router)** — pages, routing and API routes in one repo
- **TypeScript** — shared types for the whole data model (`src/lib/types.ts`)
- **Tailwind CSS** — utility styling, solid colours, no gradients
- **Node `crypto`** — scrypt password hashing + random session tokens
- **JSON file store** (`data/db.json`) — see trade-offs below

## Architecture

Every screen is broken into small parts — each part is its own component
file with one job and a header comment — and the page file only fetches
data, holds state and connects the parts. Components are grouped by feature:

```
src/
├── app/                             Pages are thin: fetch + state + connect parts
│   ├── page.tsx                     Home (connects home/ parts)
│   ├── login/, signup/              Auth pages (shared AuthForm component)
│   ├── dashboard/
│   │   ├── page.tsx                 Dashboard (connects dashboard/ parts)
│   │   └── events/
│   │       ├── new/page.tsx         Create event (NewEventForm part)
│   │       └── [id]/
│   │           ├── edit/page.tsx    THE BUILDER page (state + save + parts)
│   │           └── participants/    Participants (connects participants/ parts)
│   ├── e/[slug]/page.tsx            Public event page (connects public-event/ parts)
│   └── api/
│       ├── auth/…                   signup / login / logout / me
│       ├── events/…                 CRUD + participants (login required)
│       └── public/[slug]/…          Public event data + registration
├── components/
│   ├── home/                        HomeHeader, HomeHero, FeatureGrid
│   ├── dashboard/                   StatsCards, RegistrationsChart,
│   │                                EventList, EventCard, types
│   ├── event-editor/                EditorHeader, EditorTabs, DetailsForm,
│   │                                LandingBuilder (HeroEditor, SectionToggles,
│   │                                AgendaEditor, SpeakersEditor),
│   │                                FormFieldsBuilder, TicketsEditor,
│   │                                FormPreview, LivePreviewPanel, editorHelpers
│   ├── participants/                ParticipantsToolbar, ParticipantsTable,
│   │                                CsvExportButton
│   ├── public-event/                LandingPreview (connects HeroSection,
│   │                                AboutSection, AgendaSection, SpeakersSection)
│   │                                — used by BOTH builder preview and public
│   │                                page; RegistrationForm, TicketPicker,
│   │                                CustomFieldInput, TicketSuccess, QrVisual,
│   │                                EventNotFound, SectionHeading
│   ├── new-event/                   NewEventForm
│   ├── shared/                      ThemeColorPicker (create + builder)
│   ├── AuthForm.tsx                 Shared login/signup form
│   └── DashboardShell.tsx           Dashboard layout + auth guard
└── lib/
    ├── types.ts                     The full data model in one file
    ├── db.ts                        JSON store: read/write/seed/slug helpers
    ├── auth.ts                      scrypt hashing, sessions, cookie helpers
    └── format.ts                    Date formatting for display
data/db.json                         Created automatically on first run
```

### How data flows

1. A page (client component) calls an API route with `fetch`.
2. The API route reads `data/db.json` via `readDb()`, checks the session
   cookie (`getCurrentOrg`), validates input, mutates the object, and
   writes it back with `writeDb()`.
3. The route returns JSON; the page updates its React state and re-renders.

### How auth works

- Signup/login verify the password against a **scrypt hash + salt**
  (plain passwords are never stored).
- On success the server creates a random **session token**, stores it in the
  db, and sends it as an **httpOnly cookie** (page JavaScript cannot read it).
- Every protected API route resolves the cookie → session → organisation and
  scopes all queries to that organisation's own events.

### The builder idea

The event record contains a `landing` object (hero, about, agenda, speakers,
section toggles), `formFields`, and `tickets`. The builder edits this object in
React state; the preview re-renders on every keystroke because it is just a
function of that state. Publishing flips `status` to `published`, which makes
`/e/[slug]` publicly readable. Nothing about the public page is hardcoded.

## Trade-offs & honest notes

- **JSON file store instead of a database.** Chosen deliberately so the project
  runs with `npm install && npm run dev` and zero configuration — ideal for
  reviewing a take-home. All persistence is isolated in `src/lib/db.ts`, so
  moving to **Supabase/Postgres** means re-implementing `readDb`/`writeDb`
  (or per-entity queries) and mapping `types.ts` to tables; pages and API
  contracts stay the same. A real deployment would also need this because
  serverless filesystems are ephemeral and concurrent writes to one file
  don't scale.
- **No payment gateway.** Ticket prices are tracked and revenue is computed,
  but registration does not charge money — integrating Razorpay/Stripe would
  be the next step, with the order created before incrementing `sold`.
- **QR visual is a placeholder pattern**, deterministic per confirmation code,
  not a scannable QR. Swapping in a QR library is a one-function change.
- **No email sending** (confirmation is shown on screen). Transactional email
  would plug into the register API route.
- Sessions don't expire server-side yet (cookie expires in 7 days).

## Scripts

```bash
npm run dev     # development server
npm run build   # production build (verified passing)
npm run start   # run the production build
```
