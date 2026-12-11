/**
 * EventCard.tsx — One event row in the dashboard list.
 * Shows the theme-colour stripe, title, status badge (draft/published),
 * date + venue, per-event stats, and quick actions: Edit / Builder,
 * Participants, Public page (published only) and Delete.
 */
"use client";

import Link from "next/link";
import { formatDate } from "@/lib/format";
import { EventWithStats } from "./types";

interface Props {
  event: EventWithStats;
  onDelete: (id: string, title: string) => void; // page confirms + calls API
}

export default function EventCard({ event, onDelete }: Props) {
  return (
    <div className="card flex flex-wrap items-center gap-4">
      {/* Theme-colour stripe on the left edge. */}
      <div className="h-12 w-2 shrink-0 rounded" style={{ backgroundColor: event.themeColor }} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-lg font-bold">{event.title}</h2>
          {/* Status badge: green when published, amber when draft. */}
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${event.status === "published" ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>
            {event.status}
          </span>
        </div>
        <p className="text-sm text-gray-500">{formatDate(event.date)}{event.venue ? ` · ${event.venue}` : ""}</p>
        <p className="mt-1 text-sm text-gray-600">
          <b>{event.stats.registrations}</b> registrations · <b>{event.stats.ticketsSold}</b> tickets sold · <b>₹{event.stats.revenue.toLocaleString("en-IN")}</b> revenue
        </p>
      </div>
      {/* Quick actions for this event. */}
      <div className="flex flex-wrap gap-2">
        <Link href={`/dashboard/events/${event.id}/edit`} className="btn-primary">Edit / Builder</Link>
        <Link href={`/dashboard/events/${event.id}/participants`} className="btn-secondary">Participants</Link>
        {event.status === "published" && (
          <Link href={`/e/${event.slug}`} target="_blank" className="btn-secondary">Public page ↗</Link>
        )}
        <button onClick={() => onDelete(event.id, event.title)} className="btn-danger">Delete</button>
      </div>
    </div>
  );
}
