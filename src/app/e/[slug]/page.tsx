/**
 * e/[slug]/page.tsx — The PUBLIC event page (shareable link).
 * Anyone can open it without an account. The page fetches the event,
 * holds the registration form state, and CONNECTS the public-event
 * parts (src/components/public-event/):
 *   LandingPreview   — the landing page the organiser built
 *   RegistrationForm — ticket picker + name/email + custom fields
 *   TicketSuccess    — confirmation ticket after registering
 *   EventNotFound    — shown for drafts / wrong links
 */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import LandingPreview from "@/components/public-event/LandingPreview";
import RegistrationForm from "@/components/public-event/RegistrationForm";
import TicketSuccess from "@/components/public-event/TicketSuccess";
import EventNotFound from "@/components/public-event/EventNotFound";
import { EventRecord, Participant } from "@/lib/types";

export default function PublicEventPage({ params }: { params: { slug: string } }) {
  const [event, setEvent] = useState<EventRecord | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [ticketId, setTicketId] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<Participant | null>(null);

  // Load the published event for this slug once when the page opens.
  useEffect(() => {
    fetch(`/api/public/${params.slug}`)
      .then(async (res) => {
        if (!res.ok) {
          setNotFound(true);
          return;
        }
        const data = await res.json();
        setEvent(data.event);
        // Pre-select the first ticket that still has quantity left.
        const available = data.event.tickets.find((t: any) => t.sold < t.quantity);
        if (available) setTicketId(available.id);
      })
      .catch(() => setNotFound(true));
  }, [params.slug]);

  // Submit the registration; the server validates everything again
  // (published? required fields? sold out? duplicate email?).
  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    const res = await fetch(`/api/public/${params.slug}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, ticketId, answers }),
    });
    const data = await res.json();
    setSubmitting(false);
    if (!res.ok) {
      setError(data.error || "Registration failed. Please try again.");
      return;
    }
    setConfirmation(data.participant);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (notFound) return <EventNotFound />;
  if (!event) return <main className="flex min-h-screen items-center justify-center text-gray-500">Loading event…</main>;

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      {/* The built landing page (same component as the builder preview). */}
      <LandingPreview event={event} />

      {/* After registering show the success ticket; before that, the form. */}
      {confirmation ? (
        <TicketSuccess event={event} confirmation={confirmation} />
      ) : (
        <RegistrationForm
          event={event}
          name={name}
          email={email}
          ticketId={ticketId}
          answers={answers}
          error={error}
          submitting={submitting}
          onNameChange={setName}
          onEmailChange={setEmail}
          onTicketSelect={setTicketId}
          onAnswerChange={(fieldId, value) => setAnswers({ ...answers, [fieldId]: value })}
          onSubmit={handleRegister}
        />
      )}

      <p className="mt-8 text-center text-sm text-gray-400">
        Powered by <Link href="/" className="font-semibold text-teal-700">EventHub</Link>
      </p>
    </main>
  );
}
