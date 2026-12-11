/**
 * ParticipantsToolbar.tsx — Controls row above the participants table:
 * search box (name/email), ticket-type filter dropdown, and the CSV
 * export button. Search/filter state lives in the page; this component
 * only displays the controls and reports changes.
 */
"use client";

import { EventRecord, Participant } from "@/lib/types";
import CsvExportButton from "./CsvExportButton";

interface Props {
  event: EventRecord; // ticket categories for the filter + CSV columns
  filtered: Participant[]; // rows after search/filter (for CSV + count)
  search: string;
  ticketFilter: string; // "all" or a ticket category name
  onSearchChange: (value: string) => void;
  onTicketFilterChange: (value: string) => void;
}

export default function ParticipantsToolbar(props: Props) {
  const { event, filtered, search, ticketFilter } = props;
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <input className="input max-w-xs" placeholder="Search name or email…" value={search} onChange={(e) => props.onSearchChange(e.target.value)} />
      <select className="input w-52" value={ticketFilter} onChange={(e) => props.onTicketFilterChange(e.target.value)}>
        <option value="all">All ticket types</option>
        {event.tickets.map((t) => <option key={t.id} value={t.name}>{t.name}</option>)}
      </select>
      <CsvExportButton event={event} participants={filtered} />
    </div>
  );
}
