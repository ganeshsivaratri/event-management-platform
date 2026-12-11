/**
 * ThemeColorPicker.tsx — Theme colour chooser (preset swatches + custom picker).
 *
 * Used in two places:
 *   1. The "create event" screen (choosing the colour for a new event).
 *   2. The builder's Details tab (changing an existing event's colour).
 * The parent owns the colour value; this component only reports changes
 * through onChange. `showValue` also prints the hex code next to the
 * picker (the builder shows it, the create screen does not).
 */
"use client";

// Preset theme colours offered as round swatches.
export const THEMES = ["#0f766e", "#b45309", "#be123c", "#1d4ed8", "#15803d", "#111827"];

interface Props {
  value: string; // currently selected colour, e.g. "#0f766e"
  onChange: (color: string) => void; // called with the new colour
  showValue?: boolean; // also show the hex text (builder only)
}

export default function ThemeColorPicker({ value, onChange, showValue }: Props) {
  return (
    <div className="flex items-center gap-2">
      {/* One round button per preset colour; the selected one gets a ring. */}
      {THEMES.map((color) => (
        <button
          key={color}
          type="button"
          onClick={() => onChange(color)}
          className={`h-9 w-9 rounded-full ring-2 ring-offset-2 ${value === color ? "ring-gray-800" : "ring-transparent"}`}
          style={{ backgroundColor: color }}
          aria-label={color}
        />
      ))}
      {/* Native colour input for any custom colour. */}
      <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="h-9 w-12 cursor-pointer" />
      {showValue && <span className="text-sm text-gray-500">{value}</span>}
    </div>
  );
}
