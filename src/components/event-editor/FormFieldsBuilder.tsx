/**
 * FormFieldsBuilder.tsx — Builder tab 3: dynamic registration form fields.
 * The organiser adds extra questions (text / email / phone / dropdown /
 * checkbox), marks them required, and sets dropdown options. Fields are
 * stored as data on the event; the form preview and the public page both
 * render inputs from this same list.
 */
"use client";

import { FieldType, FormField } from "@/lib/types";
import { uid } from "./editorHelpers";

interface Props {
  formFields: FormField[];
  onChange: (formFields: FormField[]) => void;
}

export default function FormFieldsBuilder({ formFields, onChange }: Props) {
  // Append a new text question.
  const addField = () =>
    onChange([...formFields, { id: uid(), label: "New question", type: "text", required: false }]);

  // Update one property of one field: map the list, replace only the match.
  const editField = (id: string, patch: Partial<FormField>) =>
    onChange(formFields.map((f) => (f.id === id ? { ...f, ...patch } : f)));

  return (
    <>
      <p className="text-sm text-gray-500">
        Name and email are always collected. Add extra questions below — they appear
        instantly in the form preview and on the public page.
      </p>
      <div className="flex items-center justify-between">
        <label className="label">Custom fields</label>
        <button onClick={addField} className="btn-secondary px-3 py-1 text-sm">+ Add field</button>
      </div>
      <div className="space-y-3">
        {formFields.map((field) => (
          <div key={field.id} className="rounded-xl bg-gray-50 p-3 ring-1 ring-gray-200">
            <div className="flex flex-wrap gap-2">
              <input className="input min-w-40 flex-1" value={field.label} placeholder="Question label"
                onChange={(e) => editField(field.id, { label: e.target.value })} />
              <select className="input w-36" value={field.type}
                onChange={(e) => editField(field.id, { type: e.target.value as FieldType })}>
                <option value="text">Text</option>
                <option value="email">Email</option>
                <option value="phone">Phone</option>
                <option value="select">Dropdown</option>
                <option value="checkbox">Checkbox</option>
              </select>
              <label className="flex items-center gap-1 text-sm font-medium">
                <input type="checkbox" checked={field.required} className="h-4 w-4 accent-teal-700"
                  onChange={(e) => editField(field.id, { required: e.target.checked })} />
                Required
              </label>
              <button onClick={() => onChange(formFields.filter((f) => f.id !== field.id))} className="btn-danger px-2" title="Remove">✕</button>
            </div>
            {/* Dropdown fields also need their options, typed comma-separated. */}
            {field.type === "select" && (
              <input className="input mt-2" placeholder="Options, comma separated: Beginner, Intermediate, Advanced"
                value={(field.options || []).join(", ")}
                onChange={(e) => editField(field.id, { options: e.target.value.split(",").map((o) => o.trim()).filter(Boolean) })} />
            )}
          </div>
        ))}
        {formFields.length === 0 && <p className="text-sm text-gray-400">No custom fields — only name and email will be asked.</p>}
      </div>
    </>
  );
}
