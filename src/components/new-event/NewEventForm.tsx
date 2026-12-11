/**
 * NewEventForm.tsx — Basic-details form on the "create event" screen.
 * Title, description, date, time, venue and theme colour. The page owns
 * the form state and the submit logic; this component only renders the
 * fields and reports every keystroke through onUpdate(field, value).
 */
"use client";

import ThemeColorPicker from "@/components/shared/ThemeColorPicker";

// Shape of the create-event form values held by the page.
export interface NewEventFormValues {
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  themeColor: string;
}

interface Props {
  form: NewEventFormValues;
  error: string; // error message from the API ("" = none)
  loading: boolean; // true while the create request is in flight
  onUpdate: (field: string, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function NewEventForm({ form, error, loading, onUpdate, onSubmit }: Props) {
  return (
    <form onSubmit={onSubmit} className="card mt-6 max-w-2xl space-y-4">
      <div>
        <label className="label">Event title *</label>
        <input className="input" value={form.title} onChange={(e) => onUpdate("title", e.target.value)} placeholder="e.g. Tech Summit 2027" required />
      </div>
      <div>
        <label className="label">Short description</label>
        <textarea className="input" rows={3} value={form.description} onChange={(e) => onUpdate("description", e.target.value)} placeholder="What is this event about?" />
      </div>
      {/* Date and time side by side on wider screens. */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label">Date</label>
          <input className="input" type="date" value={form.date} onChange={(e) => onUpdate("date", e.target.value)} />
        </div>
        <div>
          <label className="label">Time</label>
          <input className="input" value={form.time} onChange={(e) => onUpdate("time", e.target.value)} placeholder="e.g. 10:00 AM" />
        </div>
      </div>
      <div>
        <label className="label">Venue</label>
        <input className="input" value={form.venue} onChange={(e) => onUpdate("venue", e.target.value)} placeholder="e.g. Innovation Hall, Hyderabad" />
      </div>
      <div>
        <label className="label">Theme colour</label>
        <ThemeColorPicker value={form.themeColor} onChange={(color) => onUpdate("themeColor", color)} />
      </div>
      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>}
      <button className="btn-primary py-3" disabled={loading}>
        {loading ? "Creating…" : "Create event & open builder →"}
      </button>
    </form>
  );
}
