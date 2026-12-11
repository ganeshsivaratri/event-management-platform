/**
 * FormPreview.tsx — Disabled preview of the registration form, shown on
 * the right side of the builder while the Registration Form tab is active.
 * It renders exactly the fields participants will see (name, email, then
 * the organiser's custom fields), but every input is disabled because it
 * is only a preview.
 */
import { EventRecord } from "@/lib/types";

export default function FormPreview({ event }: { event: EventRecord }) {
  return (
    <div className="card space-y-4">
      <h2 className="text-xl font-bold">Register for {event.title}</h2>
      {/* Name and email are always collected. */}
      <div><label className="label">Full name *</label><input className="input" placeholder="Your name" disabled /></div>
      <div><label className="label">Email *</label><input className="input" placeholder="you@example.com" disabled /></div>
      {/* One disabled input per custom field, matching its type. */}
      {event.formFields.map((field) => (
        <div key={field.id}>
          {field.type === "checkbox" ? (
            <label className="flex items-center gap-2 font-medium">
              <input type="checkbox" className="h-4 w-4 accent-teal-700" disabled /> {field.label}
            </label>
          ) : (
            <>
              <label className="label">{field.label}{field.required ? " *" : ""}</label>
              {field.type === "select" ? (
                <select className="input" disabled>
                  <option>Select an option</option>
                  {(field.options || []).map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input className="input" placeholder={field.label} disabled />
              )}
            </>
          )}
        </div>
      ))}
      <button className="w-full rounded-lg py-3 font-bold text-white" style={{ backgroundColor: event.themeColor }} disabled>
        Register now
      </button>
    </div>
  );
}
