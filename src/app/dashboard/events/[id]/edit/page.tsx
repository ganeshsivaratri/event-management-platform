/**
 * dashboard/events/[id]/edit/page.tsx — THE BUILDER (most important page).
 *
 * This page holds ONE event object in React state and CONNECTS the
 * builder parts (src/components/event-editor/):
 *   EditorHeader   — title, status, Save / Publish buttons
 *   EditorTabs     — the four tab buttons
 *   Left column    — editor part for the active tab:
 *                      1. DetailsForm        (title, date, venue, slug, theme)
 *                      2. LandingBuilder     (hero, toggles, agenda, speakers)
 *                      3. FormFieldsBuilder  (dynamic registration fields)
 *                      4. TicketsEditor      (ticket categories)
 *   LivePreviewPanel — right column; renders from the same state, so
 *                      every keystroke updates the preview instantly.
 *
 * "Save" sends the whole event to PUT /api/events/[id].
 */
"use client";

import { useEffect, useState } from "react";
import DashboardShell from "@/components/DashboardShell";
import EditorHeader from "@/components/event-editor/EditorHeader";
import EditorTabs from "@/components/event-editor/EditorTabs";
import DetailsForm from "@/components/event-editor/DetailsForm";
import LandingBuilder from "@/components/event-editor/LandingBuilder";
import FormFieldsBuilder from "@/components/event-editor/FormFieldsBuilder";
import TicketsEditor from "@/components/event-editor/TicketsEditor";
import LivePreviewPanel from "@/components/event-editor/LivePreviewPanel";
import { Tab } from "@/components/event-editor/editorHelpers";
import { EventRecord } from "@/lib/types";

export default function EditEventPage({ params }: { params: { id: string } }) {
  const [event, setEvent] = useState<EventRecord | null>(null);
  const [tab, setTab] = useState<Tab>("landing");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Load the event once when the page opens.
  useEffect(() => {
    fetch(`/api/events/${params.id}`)
      .then((r) => r.json())
      .then((data) => setEvent(data.event || null));
  }, [params.id]);

  if (!event) {
    return <DashboardShell><p className="text-gray-500">Loading builder…</p></DashboardShell>;
  }

  // ---- State update helpers (each creates a new object so React re-renders) ----
  // Editor parts call these; the preview reads the same state.
  const update = (patch: Partial<EventRecord>) => setEvent({ ...event, ...patch });
  const updateLanding = (patch: Partial<EventRecord["landing"]>) =>
    setEvent({ ...event, landing: { ...event.landing, ...patch } });

  // Save the whole event; optionally also flip draft/published in the same save.
  async function save(statusOverride?: "draft" | "published") {
    if (!event) return;
    setSaving(true);
    setMessage("");
    const payload = { ...event, status: statusOverride || event.status };
    const res = await fetch(`/api/events/${event.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    setSaving(false);
    if (res.ok) {
      setEvent(data.event);
      setMessage(statusOverride === "published" ? "✅ Published! Your public page is live." : "✅ Saved successfully.");
    } else {
      setMessage(`❌ ${data.error || "Save failed."}`);
    }
  }

  return (
    <DashboardShell>
      {/* Header row: title, status, save/publish actions */}
      <EditorHeader event={event} saving={saving} onSave={save} />
      {message && <p className="mt-3 rounded-lg bg-teal-50 px-3 py-2 text-sm font-medium text-teal-800">{message}</p>}

      {/* Tabs */}
      <EditorTabs tab={tab} onTabChange={setTab} />

      <div className="mt-6 grid items-start gap-6 xl:grid-cols-2">
        {/* ================= LEFT: editor part for the active tab ================= */}
        <div className="card space-y-5">
          {tab === "details" && <DetailsForm event={event} update={update} />}

          {tab === "landing" && (
            <LandingBuilder landing={event.landing} updateLanding={updateLanding} />
          )}

          {tab === "form" && (
            <FormFieldsBuilder
              formFields={event.formFields}
              onChange={(formFields) => update({ formFields })}
            />
          )}

          {tab === "tickets" && (
            <TicketsEditor
              tickets={event.tickets}
              onChange={(tickets) => update({ tickets })}
            />
          )}

          <button onClick={() => save()} disabled={saving} className="btn-primary w-full py-3">
            {saving ? "Saving…" : "Save all changes"}
          </button>
        </div>

        {/* ================= RIGHT: live preview ================= */}
        <LivePreviewPanel event={event} tab={tab} />
      </div>
    </DashboardShell>
  );
}
