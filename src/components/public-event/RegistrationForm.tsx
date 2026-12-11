/**
 * RegistrationForm.tsx — The registration card on the public event page.
 * Connects the parts: TicketPicker (choose a ticket), name/email inputs,
 * one CustomFieldInput per organiser-created field, error message and
 * the submit button. All state lives in the page; this component only
 * displays values and reports changes through the callback props.
 */
"use client";

import { EventRecord } from "@/lib/types";
import TicketPicker from "./TicketPicker";
import CustomFieldInput from "./CustomFieldInput";

interface Props {
  event: EventRecord; // event being registered for (tickets + fields)
  name: string;
  email: string;
  ticketId: string; // selected ticket category id
  answers: Record<string, string>; // custom field id -> answer
  error: string; // error message from the API ("" = none)
  submitting: boolean; // true while the register request is in flight
  onNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onTicketSelect: (ticketId: string) => void;
  onAnswerChange: (fieldId: string, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function RegistrationForm(props: Props) {
  const { event, name, email, ticketId, answers, error, submitting } = props;
  return (
    <section className="card mt-8">
      <h2 className="text-2xl font-extrabold">Register for this event</h2>
      <p className="mt-1 text-gray-500">Fill the form below — no account needed.</p>

      <form onSubmit={props.onSubmit} className="mt-6 space-y-5">
        {/* Ticket category picker (radio cards). */}
        <TicketPicker
          tickets={event.tickets}
          ticketId={ticketId}
          onSelect={props.onTicketSelect}
          themeColor={event.themeColor}
        />

        {/* Name and email are always collected for every event. */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Full name *</label>
            <input className="input" value={name} onChange={(e) => props.onNameChange(e.target.value)} placeholder="Your name" required />
          </div>
          <div>
            <label className="label">Email *</label>
            <input className="input" type="email" value={email} onChange={(e) => props.onEmailChange(e.target.value)} placeholder="you@example.com" required />
          </div>
        </div>

        {/* Custom fields created by the organiser in the form builder. */}
        {event.formFields.map((field) => (
          <CustomFieldInput
            key={field.id}
            field={field}
            value={answers[field.id] || ""}
            onChange={(value) => props.onAnswerChange(field.id, value)}
          />
        ))}

        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>}
        <button
          className="w-full rounded-lg py-3 text-lg font-bold text-white transition hover:opacity-90 disabled:opacity-50"
          style={{ backgroundColor: event.themeColor }}
          disabled={submitting || !ticketId}
        >
          {submitting ? "Registering…" : "Register now"}
        </button>
      </form>
    </section>
  );
}
