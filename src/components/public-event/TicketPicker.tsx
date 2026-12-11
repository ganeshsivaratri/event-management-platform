/**
 * TicketPicker.tsx — Ticket category chooser on the public registration
 * form. Each category is a selectable radio-style card showing name,
 * price (or "Free") and how many are left. Sold-out categories are
 * disabled here in the UI; the server checks again on submit, which is
 * the real protection against overselling.
 */
"use client";

import { TicketCategory } from "@/lib/types";

interface Props {
  tickets: TicketCategory[]; // all ticket categories of the event
  ticketId: string; // currently selected ticket id
  onSelect: (ticketId: string) => void; // called when a card is clicked
  themeColor: string; // event theme colour for price + selected ring
}

export default function TicketPicker({ tickets, ticketId, onSelect, themeColor }: Props) {
  return (
    <div>
      <label className="label">Choose your ticket</label>
      <div className="grid gap-3 sm:grid-cols-3">
        {tickets.map((ticket) => {
          const soldOut = ticket.sold >= ticket.quantity;
          const selected = ticketId === ticket.id;
          return (
            <button
              key={ticket.id}
              type="button"
              disabled={soldOut}
              onClick={() => onSelect(ticket.id)}
              className={`rounded-xl p-4 text-left ring-2 transition ${selected ? "bg-gray-50" : "ring-gray-200"} ${soldOut ? "cursor-not-allowed opacity-50" : ""}`}
              style={selected ? { ["--tw-ring-color" as any]: themeColor } : undefined}
            >
              <p className="font-bold">{ticket.name}</p>
              <p className="mt-1 text-xl font-extrabold" style={{ color: themeColor }}>
                {ticket.price === 0 ? "Free" : `₹${ticket.price}`}
              </p>
              <p className="text-sm text-gray-500">
                {soldOut ? "Sold out" : `${ticket.quantity - ticket.sold} left`}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
