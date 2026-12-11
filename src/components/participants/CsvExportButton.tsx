/**
 * CsvExportButton.tsx — "Export CSV" button on the participants screen.
 * Builds a CSV file from the currently filtered participants (including
 * one column per custom form field) and downloads it in the browser.
 * No library needed: a Blob + a temporary download link does the job.
 */
"use client";

import { EventRecord, Participant } from "@/lib/types";

interface Props {
  event: EventRecord; // provides custom field labels + file name (slug)
  participants: Participant[]; // the filtered rows to export
}

export default function CsvExportButton({ event, participants }: Props) {
  /**
   * Builds the CSV string and triggers the download.
   * Values are wrapped in quotes and inner quotes doubled — the standard
   * CSV escaping rule — so commas in answers cannot break the file.
   */
  function exportCsv() {
    const fieldLabels = event.formFields.map((f) => f.label);
    const header = ["Name", "Email", "Ticket", "Confirmation Code", "Registered On", ...fieldLabels];
    const rows = participants.map((p) => [
      p.name,
      p.email,
      p.ticketName,
      p.code,
      new Date(p.createdAt).toLocaleString("en-IN"),
      ...event.formFields.map((f) => p.answers[f.id] || ""),
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    // Create a temporary download link pointing at an in-memory Blob.
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${event.slug}-participants.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <button onClick={exportCsv} className="btn-primary">⬇ Export CSV ({participants.length})</button>
  );
}
