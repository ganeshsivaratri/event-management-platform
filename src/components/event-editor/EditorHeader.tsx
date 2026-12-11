/**
 * EditorHeader.tsx — Top row of the builder screen: event title, status,
 * public link (when published), and the Save draft / Publish / Unpublish
 * buttons. The actual save logic lives in the page; this part only calls
 * onSave, optionally with a status override to publish/unpublish in the
 * same save.
 */
"use client";

import Link from "next/link";
import { EventRecord } from "@/lib/types";

interface Props {
  event: EventRecord;
  saving: boolean; // true while a save request is in flight
  onSave: (statusOverride?: "draft" | "published") => void;
}

export default function EditorHeader({ event, saving, onSave }: Props) {
  // Full public URL for display (origin is only known in the browser).
  const publicUrl = typeof window !== "undefined" ? `${window.location.origin}/e/${event.slug}` : `/e/${event.slug}`;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-2xl font-extrabold">{event.title}</h1>
        <p className="text-sm text-gray-500">
          Status: <b>{event.status}</b>
          {event.status === "published" && (
            <> · Public link: <Link href={`/e/${event.slug}`} target="_blank" className="font-semibold text-teal-700 underline">{publicUrl}</Link></>
          )}
        </p>
      </div>
      <button onClick={() => onSave()} disabled={saving} className="btn-secondary">{saving ? "Saving…" : "Save draft"}</button>
      {/* Publish when draft, Unpublish when already published. */}
      {event.status === "draft" ? (
        <button onClick={() => onSave("published")} disabled={saving} className="btn-primary">Publish event</button>
      ) : (
        <button onClick={() => onSave("draft")} disabled={saving} className="btn-secondary">Unpublish</button>
      )}
    </div>
  );
}
