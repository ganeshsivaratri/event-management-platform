/**
 * DetailsForm.tsx — Builder tab 1: basic event details.
 * Title, description, date, time, venue, public URL slug and theme
 * colour. Every keystroke calls update(patch) in the page, which creates
 * a new event object so the live preview re-renders instantly.
 */
"use client";

import { EventRecord } from "@/lib/types";
import ThemeColorPicker from "@/components/shared/ThemeColorPicker";

interface Props {
  event: EventRecord;
  update: (patch: Partial<EventRecord>) => void; // merge fields into state
}

export default function DetailsForm({ event, update }: Props) {
  return (
    <>
      <div><label className="label">Event title</label>
        <input className="input" value={event.title} onChange={(e) => update({ title: e.target.value })} /></div>
      <div><label className="label">Description</label>
        <textarea className="input" rows={3} value={event.description} onChange={(e) => update({ description: e.target.value })} /></div>
      {/* Date and time side by side on wider screens. */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label">Date</label>
          <input className="input" type="date" value={event.date} onChange={(e) => update({ date: e.target.value })} /></div>
        <div><label className="label">Time</label>
          <input className="input" value={event.time} onChange={(e) => update({ time: e.target.value })} placeholder="10:00 AM" /></div>
      </div>
      <div><label className="label">Venue</label>
        <input className="input" value={event.venue} onChange={(e) => update({ venue: e.target.value })} /></div>
      <div><label className="label">Public URL slug (/e/…)</label>
        <input className="input" value={event.slug} onChange={(e) => update({ slug: e.target.value })} /></div>
      <div>
        <label className="label">Theme colour</label>
        {/* Shared picker; showValue prints the hex code next to it. */}
        <ThemeColorPicker value={event.themeColor} onChange={(color) => update({ themeColor: color })} showValue />
      </div>
    </>
  );
}
