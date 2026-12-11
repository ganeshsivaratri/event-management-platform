/**
 * dashboard/events/new/page.tsx — Create a new event (basic details only).
 * The page holds the form state and submit logic; the fields themselves
 * are the NewEventForm part (src/components/new-event/). After creation
 * the user is taken straight to the builder page, where the landing
 * page, form fields and tickets are designed.
 */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardShell from "@/components/DashboardShell";
import NewEventForm, { NewEventFormValues } from "@/components/new-event/NewEventForm";
import { THEMES } from "@/components/shared/ThemeColorPicker";

export default function NewEventPage() {
  const router = useRouter();
  const [form, setForm] = useState<NewEventFormValues>({ title: "", description: "", date: "", time: "", venue: "", themeColor: THEMES[0] });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Update one form field by name, keeping the others unchanged.
  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "Could not create the event.");
      return;
    }
    // Go directly to the builder for the new event.
    router.push(`/dashboard/events/${data.event.id}/edit`);
  }

  return (
    <DashboardShell>
      <h1 className="text-3xl font-extrabold">Create a new event</h1>
      <p className="mt-1 text-gray-500">Basic details first — you will design the landing page next.</p>

      <NewEventForm
        form={form}
        error={error}
        loading={loading}
        onUpdate={update}
        onSubmit={handleSubmit}
      />
    </DashboardShell>
  );
}
