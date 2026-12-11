/**
 * EventList.tsx — The dashboard's list of events.
 * Handles the three states: still loading, no events yet (empty state
 * with a create button), and the normal list of EventCards.
 */
"use client";

import Link from "next/link";
import { EventWithStats } from "./types";
import EventCard from "./EventCard";

interface Props {
  events: EventWithStats[];
  loading: boolean; // true until GET /api/events answers
  onDelete: (id: string, title: string) => void;
}

export default function EventList({ events, loading, onDelete }: Props) {
  return (
    <div className="mt-6 space-y-4">
      {loading && <p className="text-gray-500">Loading events…</p>}
      {/* Empty state: guide a new organisation to create its first event. */}
      {!loading && events.length === 0 && (
        <div className="card text-center">
          <p className="text-lg font-semibold">No events yet</p>
          <p className="mt-1 text-gray-500">Create your first event to get started.</p>
          <Link href="/dashboard/events/new" className="btn-primary mt-4">+ Create event</Link>
        </div>
      )}
      {/* One card per event. */}
      {events.map((event) => (
        <EventCard key={event.id} event={event} onDelete={onDelete} />
      ))}
    </div>
  );
}
