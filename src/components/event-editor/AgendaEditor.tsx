/**
 * AgendaEditor.tsx — Agenda list editor in the Landing Page Builder tab.
 * Add items, edit time/title/description, remove items, and reorder with
 * up/down buttons. Every change builds a NEW array and reports it through
 * onChange, so React re-renders the live preview (immutability).
 */
"use client";

import { AgendaItem } from "@/lib/types";
import { uid } from "./editorHelpers";

interface Props {
  agenda: AgendaItem[];
  onChange: (agenda: AgendaItem[]) => void;
}

export default function AgendaEditor({ agenda, onChange }: Props) {
  // Append a new blank session at the end of the list.
  const addAgenda = () =>
    onChange([...agenda, { id: uid(), time: "10:00 AM", title: "New session", description: "" }]);

  // Move one item up (-1) or down (+1) by swapping it with its neighbour.
  const moveAgenda = (index: number, direction: -1 | 1) => {
    const next = [...agenda];
    const target = index + direction;
    if (target < 0 || target >= next.length) return; // already at an end
    [next[index], next[target]] = [next[target], next[index]]; // swap neighbours
    onChange(next);
  };

  // Update one field of one item: map the list, replace only the match.
  const editItem = (id: string, patch: Partial<AgendaItem>) =>
    onChange(agenda.map((a) => (a.id === id ? { ...a, ...patch } : a)));

  return (
    <div>
      <div className="flex items-center justify-between">
        <label className="label">Agenda items</label>
        <button onClick={addAgenda} className="btn-secondary px-3 py-1 text-sm">+ Add item</button>
      </div>
      <div className="space-y-3">
        {agenda.map((item, i) => (
          <div key={item.id} className="rounded-xl bg-gray-50 p-3 ring-1 ring-gray-200">
            <div className="flex gap-2">
              <input className="input w-28" value={item.time} placeholder="10:00 AM"
                onChange={(e) => editItem(item.id, { time: e.target.value })} />
              <input className="input flex-1" value={item.title} placeholder="Session title"
                onChange={(e) => editItem(item.id, { title: e.target.value })} />
              <button onClick={() => moveAgenda(i, -1)} className="btn-secondary px-2" title="Move up">↑</button>
              <button onClick={() => moveAgenda(i, 1)} className="btn-secondary px-2" title="Move down">↓</button>
              <button onClick={() => onChange(agenda.filter((a) => a.id !== item.id))} className="btn-danger px-2" title="Remove">✕</button>
            </div>
            <input className="input mt-2" value={item.description} placeholder="Short description (optional)"
              onChange={(e) => editItem(item.id, { description: e.target.value })} />
          </div>
        ))}
        {agenda.length === 0 && <p className="text-sm text-gray-400">No agenda items yet.</p>}
      </div>
    </div>
  );
}
