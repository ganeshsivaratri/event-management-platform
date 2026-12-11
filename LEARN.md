# LEARN.md — Study guide for the code walkthrough

Read this before the interview. Every file in the project also has comments in
simple English — this guide tells you the order to read them and the questions
you will most likely be asked.

**How the code is organised (say this if they ask about structure):** every
screen is broken into small parts, each part is its own component file, and
the page only connects the parts. Components are grouped by feature under
`src/components/` — `home/`, `dashboard/`, `event-editor/`, `participants/`,
`public-event/`, `new-event/`, `shared/`. No component file is over ~90 lines,
and every file starts with a comment saying what it is for.

---

## 1. The one-paragraph explanation (memorise this)

> "EventHub is a full-stack Next.js app. Organisations sign up, create events,
> and design a public landing page using a builder with live preview — hero,
> agenda, speakers, theme colour and section toggles. They can also build a
> custom registration form and ticket categories. Publishing gives a shareable
> link, `/e/slug`, where anyone registers without an account. The organiser
> sees registrations, tickets sold and revenue on the dashboard, and can
> search, filter and export participants to CSV. Data is stored in a JSON file
> through a small data layer, so it runs with zero setup and can move to
> Supabase/Postgres by changing one module."

## 2. How a request flows through the app (example: registering)

1. Visitor opens `/e/tech-summit-2027` → `src/app/e/[slug]/page.tsx` loads.
2. Page calls `GET /api/public/tech-summit-2027` → API route reads
   `data/db.json`, finds the published event, returns it as JSON.
3. Page renders `LandingPreview` (the built page — hero/about/agenda/
   speakers section parts) + `RegistrationForm` (TicketPicker + one
   CustomFieldInput per field in `event.formFields`).
4. Visitor submits → `POST /api/public/tech-summit-2027/register`.
5. Server validates: event published? name/email valid? required fields
   filled? ticket not sold out? email not already registered?
6. Server increments `ticket.sold`, adds the participant with a confirmation
   code, writes `db.json`, returns the participant.
7. Page shows the success ticket (`TicketSuccess` part). The organiser
   immediately sees the new participant and updated stats on the dashboard.

**Login flow:** form → `POST /api/auth/login` → server finds the org, re-hashes
the typed password with the stored salt using scrypt, compares hashes → creates
a random session token, stores it, sets it as an **httpOnly cookie** → every
later API call reads that cookie to know who you are.

**Builder flow:** builder page loads the event into React state → the editor
parts (DetailsForm / LandingBuilder / FormFieldsBuilder / TicketsEditor)
report every keystroke up through `update` / `updateLanding` → the
LivePreviewPanel re-renders instantly (same LandingPreview component as the
public page, so preview = reality) → Save sends the whole event to
`PUT /api/events/[id]` → server checks ownership, preserves ticket sold
counts, writes db.

## 3. File-by-file walkthrough (read in this order)

| Order | File | What to understand |
|---|---|---|
| 1 | `src/lib/types.ts` | The data model: Organisation, Session, EventRecord (with landing/formFields/tickets inside), Participant. Everything else uses these shapes. |
| 2 | `src/lib/db.ts` | `readDb` / `writeDb` / seed data / slug helpers. The only file that touches the disk. |
| 3 | `src/lib/auth.ts` | scrypt hashing with salt, `verifyPassword`, session token + httpOnly cookie, `getCurrentOrg`. |
| 4 | `src/app/api/auth/login/route.ts` | Smallest API route — pattern for all others. Note the single generic error message. |
| 5 | `src/app/api/events/route.ts` | GET computes stats (registrations, sold, revenue) from participants; POST creates an event with defaults. |
| 6 | `src/app/api/events/[id]/route.ts` | Ownership check on every operation; PUT preserves `sold` counts and protects id/orgId from client tampering. |
| 7 | `src/app/api/public/[slug]/register/route.ts` | All registration validations + sold increment + duplicate check. |
| 8 | `src/components/public-event/LandingPreview.tsx` + section parts (`HeroSection`, `AboutSection`, `AgendaSection`, `SpeakersSection`) | Pure rendering from event data; LandingPreview only decides which sections show. Used in builder AND public page. |
| 9 | `src/app/dashboard/events/[id]/edit/page.tsx` | The builder PAGE: holds the one event object in state, `update`/`updateLanding` helpers, save logic — and connects the editor parts. Read this first, then the parts below. |
| 10 | `src/components/event-editor/` parts | One file per builder piece: `EditorHeader`, `EditorTabs`, `DetailsForm`, `LandingBuilder` (connects `HeroEditor`, `SectionToggles`, `AgendaEditor` — note the reorder swap, `SpeakersEditor`), `FormFieldsBuilder`, `TicketsEditor`, `FormPreview`, `LivePreviewPanel`. |
| 11 | `src/app/e/[slug]/page.tsx` + `src/components/public-event/` parts | Public page state + register submit; parts: `RegistrationForm`, `TicketPicker`, `CustomFieldInput`, `TicketSuccess`, `QrVisual`, `EventNotFound`. |
| 12 | `src/app/dashboard/page.tsx` + `src/components/dashboard/` parts | `StatsCards`, `RegistrationsChart` (CSS bar chart, width % of max), `EventList` + `EventCard`. |
| 13 | `src/app/dashboard/events/[id]/participants/page.tsx` + `src/components/participants/` parts | Search/filter with `useMemo` in the page; `ParticipantsToolbar`, `ParticipantsTable`, `CsvExportButton` (CSV generation + Blob download + quote escaping). |
| 14 | `src/components/DashboardShell.tsx` + `AuthForm.tsx` + `shared/ThemeColorPicker.tsx` | Auth guard pattern, shared form pattern, shared colour picker (used by create + builder). |
| 15 | `src/app/page.tsx` + `src/components/home/` parts, `layout.tsx`, `globals.css`, `src/lib/format.ts` | Home page connects `HomeHeader`/`HomeHero`/`FeatureGrid`; root layout; shared `.btn/.input/.card` classes; date formatting helper. |

## 4. Likely interview questions + short answers

**Q: Why Next.js?**
One repo for frontend + backend API routes, file-based routing (`/e/[slug]`
comes free), TypeScript support, easy deployment on Vercel.

**Q: Why a JSON file instead of a database?**
Zero-setup for review: clone, install, run. All storage is isolated in
`lib/db.ts`, so moving to Supabase/Postgres changes one module — types become
tables, `readDb/writeDb` become queries. I know the limits: no concurrency
safety, doesn't work on serverless, doesn't scale — that's exactly why it's
behind a data-layer abstraction.

**Q: How does auth work? Why httpOnly cookie?**
Passwords hashed with scrypt + random salt, never stored plain. Login creates
a random session token stored server-side; browser holds it in an httpOnly
cookie so page JavaScript (and XSS) can't steal it. Each API route resolves
cookie → session → org and scopes data to that org.

**Q: How does the live preview work?**
The event being edited lives in React state. The preview is a component that
renders purely from that state, so every keystroke re-renders it. The public
page uses the *same* component — preview and published page can never differ.

**Q: How do dynamic form fields work?**
Fields are data, not code: `{label, type, required, options}` stored on the
event. Both the builder preview and public form map over this array and render
the right input per type. Answers are stored as `{fieldId: answer}` on the
participant, and CSV columns are generated from the same field list.

**Q: How do you prevent overselling tickets?**
Server checks `ticket.sold >= ticket.quantity` before accepting, then
increments `sold`. The UI also disables sold-out tickets, but the server check
is the real protection. (With a real DB I'd use a transaction/atomic update.)

**Q: How do you stop one org seeing another's data?**
Every protected route gets the org from the session and filters by
`orgId`. Event fetch/update/delete all include the ownership condition;
drafts return 404 on the public route.

**Q: How does CSV export work?**
Build header + rows from filtered participants, wrap values in quotes and
double inner quotes (CSV escaping), create a Blob, trigger a download via a
temporary anchor element. No library needed.

**Q: What would you add next with more time?**
Real database (Supabase), payments (Razorpay) before confirming registration,
confirmation emails, scannable QR codes, image upload for banners/speakers,
session expiry, and tests for the API routes.

**Q: What was the hardest part?**
The builder state management — agenda/speakers/fields/tickets are nested
arrays inside one event object, so every edit must create new objects/arrays
(immutability) for React to re-render the preview correctly.

**Q: How is the frontend code organised?**
Screen by screen, part by part. Each screen is broken into small components
grouped by feature (`components/dashboard/`, `components/event-editor/`,
`components/public-event/`, …), each file has one job and a header comment,
and the page file only fetches data, holds state and connects the parts.
Props flow down, changes flow up through callbacks — so any part can be read
and understood on its own.

## 5. One-hour study plan

| Time | Do this |
|---|---|
| 0–10 min | Run the app. Log in as demo, click through dashboard → builder (all 4 tabs) → publish → public page → register → participants → export CSV. |
| 10–20 min | Read `types.ts`, `db.ts`, `auth.ts`. Open `data/db.json` after registering and see what changed. |
| 20–35 min | Read the API routes: login, events, events/[id], register. Trace one registration end to end. |
| 35–50 min | Read `LandingPreview` + its section parts, then the builder page and one editor part per tab. Change a hero title and watch the preview; find the code that did it (HeroEditor → updateLanding → LivePreviewPanel). |
| 50–60 min | Read section 4 above out loud. Practise the one-paragraph explanation until you can say it without looking. |

**Golden rule for the walkthrough:** if they point at any file, first say what
the file is *for* (the header comment tells you), then explain one function.
You don't need to memorise lines — you need to explain the flow.
