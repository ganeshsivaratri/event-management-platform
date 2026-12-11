/**
 * dashboard/page.tsx — The organisation's home after login.
 * This page only fetches the events, holds the state and connects the
 * dashboard parts: StatsCards (totals) → RegistrationsChart (bar chart)
 * → EventList (one EventCard per event). Parts live in
 * src/components/dashboard/.
 */
"use client";

import { useEffect, useState } from "react";
import DashboardShell from "@/components/DashboardShell";
import StatsCards from "@/components/dashboard/StatsCards";
import RegistrationsChart from "@/components/dashboard/RegistrationsChart";
import EventList from "@/components/dashboard/EventList";
import { EventWithStats } from "@/components/dashboard/types";

export default function DashboardPage() {
  const [events, setEvents] = useState<EventWithStats[]>([]);
  const [loading, setLoading] = useState(true);

  // Load this organisation's events (with stats) once when the page opens.
  useEffect(() => {
    fetch("/api/events")
      .then((r) => r.json())
      .then((data) => setEvents(data.events || []))
      .finally(() => setLoading(false));
  }, []);

  // Delete asks for confirmation, calls the API, then removes the event
  // from local state so the list updates without a page reload.
  async function deleteEvent(id: string, title: string) {
    if (!confirm(`Delete "${title}" and all its participants?`)) return;
    await fetch(`/api/events/${id}`, { method: "DELETE" });
    setEvents((prev) => prev.filter((e) => e.id !== id));
  }

  // Totals across all events for the stat cards.
  const totalRegistrations = events.reduce((s, e) => s + e.stats.registrations, 0);
  const totalRevenue = events.reduce((s, e) => s + e.stats.revenue, 0);

  return (
    <DashboardShell>
      <h1 className="text-3xl font-extrabold">Your events</h1>
      <p className="mt-1 text-gray-500">Create events, build landing pages and track registrations.</p>

      <StatsCards
        totalEvents={events.length}
        totalRegistrations={totalRegistrations}
        totalRevenue={totalRevenue}
      />

      {/* Bar chart only makes sense once at least one event exists. */}
      {events.length > 0 && <RegistrationsChart events={events} />}

      <EventList events={events} loading={loading} onDelete={deleteEvent} />
    </DashboardShell>
  );
}
