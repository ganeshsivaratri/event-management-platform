/**
 * TicketSuccess.tsx — Confirmation ticket shown after a visitor registers
 * on the public page. Shows the QR-style visual, event name, ticket type,
 * date/time, venue and the confirmation code to show at the entrance.
 */
import { EventRecord, Participant } from "@/lib/types";
import { formatDate } from "@/lib/format";
import QrVisual from "./QrVisual";

interface Props {
  event: EventRecord; // the event they registered for
  confirmation: Participant; // the saved participant record from the API
}

export default function TicketSuccess({ event, confirmation }: Props) {
  return (
    <section className="card mt-8 text-center">
      <p className="text-4xl">🎉</p>
      <h2 className="mt-2 text-2xl font-extrabold">You are registered, {confirmation.name}!</h2>
      <p className="mt-1 text-gray-500">Show this ticket at the venue entrance.</p>
      {/* Ticket card in the event theme colour: QR visual + details. */}
      <div className="mx-auto mt-6 flex max-w-md items-center gap-5 rounded-2xl p-5 text-left text-white" style={{ backgroundColor: event.themeColor }}>
        <QrVisual code={confirmation.code} color={event.themeColor} />
        <div>
          <p className="text-sm uppercase tracking-wide opacity-80">{event.title}</p>
          <p className="mt-1 text-lg font-extrabold">{confirmation.ticketName}</p>
          <p className="text-sm opacity-90">{formatDate(event.date)}{event.time ? ` · ${event.time}` : ""}</p>
          {event.venue && <p className="text-sm opacity-90">📍 {event.venue}</p>}
          <p className="mt-2 font-mono text-sm font-bold">Code: {confirmation.code}</p>
        </div>
      </div>
    </section>
  );
}
