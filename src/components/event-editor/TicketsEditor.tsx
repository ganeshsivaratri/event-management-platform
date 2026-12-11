/**
 * TicketsEditor.tsx — Builder tab 4: ticket categories.
 * Add categories, edit name / price / quantity, remove categories.
 * Sold counts are shown but never edited here — the server owns them
 * (registrations increment sold; the API preserves it on save).
 */
"use client";

import { TicketCategory } from "@/lib/types";
import { uid } from "./editorHelpers";

interface Props {
  tickets: TicketCategory[];
  onChange: (tickets: TicketCategory[]) => void;
}

export default function TicketsEditor({ tickets, onChange }: Props) {
  // Append a new free ticket category.
  const addTicket = () =>
    onChange([...tickets, { id: uid(), name: "New Ticket", price: 0, quantity: 50, sold: 0 }]);

  // Update one property of one ticket: map the list, replace only the match.
  const editTicket = (id: string, patch: Partial<TicketCategory>) =>
    onChange(tickets.map((t) => (t.id === id ? { ...t, ...patch } : t)));

  return (
    <>
      <div className="flex items-center justify-between">
        <label className="label">Ticket categories</label>
        <button onClick={addTicket} className="btn-secondary px-3 py-1 text-sm">+ Add ticket</button>
      </div>
      <div className="space-y-3">
        {tickets.map((ticket) => (
          <div key={ticket.id} className="rounded-xl bg-gray-50 p-3 ring-1 ring-gray-200">
            <div className="flex flex-wrap gap-2">
              <input className="input min-w-36 flex-1" value={ticket.name} placeholder="Ticket name"
                onChange={(e) => editTicket(ticket.id, { name: e.target.value })} />
              <label className="flex items-center gap-1 text-sm">₹
                <input className="input w-24" type="number" min={0} value={ticket.price}
                  onChange={(e) => editTicket(ticket.id, { price: Number(e.target.value) })} />
              </label>
              <label className="flex items-center gap-1 text-sm">Qty
                <input className="input w-24" type="number" min={0} value={ticket.quantity}
                  onChange={(e) => editTicket(ticket.id, { quantity: Number(e.target.value) })} />
              </label>
              <button onClick={() => onChange(tickets.filter((t) => t.id !== ticket.id))} className="btn-danger px-2" title="Remove">✕</button>
            </div>
            {/* Sold / remaining summary under each category. */}
            <p className="mt-2 text-sm text-gray-500">
              Sold: <b>{ticket.sold}</b> · Remaining: <b>{Math.max(0, ticket.quantity - ticket.sold)}</b>
              {ticket.price === 0 && " · Free ticket"}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
