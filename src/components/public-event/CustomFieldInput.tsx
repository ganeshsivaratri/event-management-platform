/**
 * CustomFieldInput.tsx — Renders ONE organiser-created registration field
 * on the public form. The field's `type` decides which input appears:
 * checkbox, dropdown (select), or a text-like input (text/email/phone).
 * Answers are reported up as strings; a checkbox answer is "Yes"/"No".
 */
"use client";

import { FormField } from "@/lib/types";

interface Props {
  field: FormField; // the field definition created in the form builder
  value: string; // current answer for this field ("" if unanswered)
  onChange: (value: string) => void; // called with the new answer
}

export default function CustomFieldInput({ field, value, onChange }: Props) {
  return (
    <div>
      {field.type === "checkbox" ? (
        // Checkbox fields show the label next to the box, no separate label.
        <label className="flex cursor-pointer items-center gap-2 font-medium">
          <input
            type="checkbox"
            className="h-4 w-4 accent-teal-700"
            checked={value === "Yes"}
            onChange={(e) => onChange(e.target.checked ? "Yes" : "No")}
          />
          {field.label}
        </label>
      ) : (
        <>
          <label className="label">{field.label}{field.required ? " *" : ""}</label>
          {field.type === "select" ? (
            // Dropdown with the organiser's options.
            <select
              className="input"
              value={value}
              required={field.required}
              onChange={(e) => onChange(e.target.value)}
            >
              <option value="">Select an option</option>
              {(field.options || []).map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          ) : (
            // Text-like input; email/phone get their matching input types
            // so mobile keyboards and browser validation behave correctly.
            <input
              className="input"
              type={field.type === "email" ? "email" : field.type === "phone" ? "tel" : "text"}
              value={value}
              required={field.required}
              placeholder={field.label}
              onChange={(e) => onChange(e.target.value)}
            />
          )}
        </>
      )}
    </div>
  );
}
