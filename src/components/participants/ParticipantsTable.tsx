/**
 * ParticipantsTable.tsx — Table of registrants for one event.
 * Fixed columns (name, email, ticket, code, registered date) plus one
 * column per custom form field the organiser created, showing each
 * participant's answer. Scrolls sideways on small screens.
 */
import { EventRecord, Participant } from "@/lib/types";

interface Props {
  event: EventRecord; // provides the custom field columns
  participants: Participant[]; // rows to show (already search/filtered)
}

export default function ParticipantsTable({ event, participants }: Props) {
  return (
    <div className="card mt-4 overflow-x-auto p-0">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="bg-gray-50 text-gray-500">
          <tr>
            <th className="px-4 py-3 font-semibold">Name</th>
            <th className="px-4 py-3 font-semibold">Email</th>
            <th className="px-4 py-3 font-semibold">Ticket</th>
            {/* One header per custom field, in builder order. */}
            {event.formFields.map((f) => <th key={f.id} className="px-4 py-3 font-semibold">{f.label}</th>)}
            <th className="px-4 py-3 font-semibold">Code</th>
            <th className="px-4 py-3 font-semibold">Registered</th>
          </tr>
        </thead>
        <tbody>
          {participants.map((p) => (
            <tr key={p.id} className="border-t border-gray-100">
              <td className="px-4 py-3 font-semibold">{p.name}</td>
              <td className="px-4 py-3 text-gray-600">{p.email}</td>
              <td className="px-4 py-3">
                <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold text-teal-800">{p.ticketName}</span>
              </td>
              {/* This participant's answer for each custom field ("—" if blank). */}
              {event.formFields.map((f) => (
                <td key={f.id} className="px-4 py-3 text-gray-600">{p.answers[f.id] || "—"}</td>
              ))}
              <td className="px-4 py-3 font-mono text-xs">{p.code}</td>
              <td className="px-4 py-3 text-gray-600">{new Date(p.createdAt).toLocaleDateString("en-IN")}</td>
            </tr>
          ))}
          {/* Empty state when the search/filter matches nobody. */}
          {participants.length === 0 && (
            <tr><td colSpan={10} className="px-4 py-10 text-center text-gray-400">
              No participants match. Share the public link to get registrations!
            </td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
