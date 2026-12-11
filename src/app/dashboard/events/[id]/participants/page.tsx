/**
 * dashboard/events/[id]/participants/page.tsx — Participant management.
 * The page fetches the event + participants, holds the search/filter
 * state, and connects the parts: ParticipantsToolbar (search, ticket
 * filter, CSV export) → ParticipantsTable (the rows). Parts live in
 * src/components/participants/.
 */
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import DashboardShell from "@/components/DashboardShell";
import ParticipantsToolbar from "@/components/participants/ParticipantsToolbar";
import ParticipantsTable from "@/components/participants/ParticipantsTable";
import { EventRecord, Participant } from "@/lib/types";

export default function ParticipantsPage({ params }: { params: { id: string } }) {
  const [event, setEvent] = useState<EventRecord | null>(null);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [search, setSearch] = useState("");
  const [ticketFilter, setTicketFilter] = useState("all");

  // Load the event and its participants once when the page opens.
  useEffect(() => {
    fetch(`/api/events/${params.id}/participants`)
      .then((r) => r.json())
      .then((data) => {
        setEvent(data.event || null);
        setParticipants(data.participants || []);
      });
  }, [params.id]);

  // Filter by search text (name/email) and selected ticket category.
  // useMemo re-runs this only when participants/search/filter change.
  const filtered = useMemo(
    () =>
      participants.filter((p) => {
        const matchesSearch =
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.email.toLowerCase().includes(search.toLowerCase());
        const matchesTicket = ticketFilter === "all" || p.ticketName === ticketFilter;
        return matchesSearch && matchesTicket;
      }),
    [participants, search, ticketFilter]
  );

  if (!event) {
    return <DashboardShell><p className="text-gray-500">Loading participants…</p></DashboardShell>;
  }

  return (
    <DashboardShell>
      <Link href="/dashboard" className="text-sm font-semibold text-teal-700">← Back to events</Link>
      <h1 className="mt-2 text-3xl font-extrabold">{event.title} — Participants</h1>
      <p className="mt-1 text-gray-500">{participants.length} total registrations</p>

      <ParticipantsToolbar
        event={event}
        filtered={filtered}
        search={search}
        ticketFilter={ticketFilter}
        onSearchChange={setSearch}
        onTicketFilterChange={setTicketFilter}
      />

      <ParticipantsTable event={event} participants={filtered} />
    </DashboardShell>
  );
}
