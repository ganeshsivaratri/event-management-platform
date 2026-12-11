/**
 * SpeakersEditor.tsx — Speakers list editor in the Landing Page Builder
 * tab. Add speakers, edit name/role, remove speakers. Same pattern as
 * AgendaEditor: every change creates a new array for React state.
 */
"use client";

import { Speaker } from "@/lib/types";
import { uid } from "./editorHelpers";

interface Props {
  speakers: Speaker[];
  onChange: (speakers: Speaker[]) => void;
}

export default function SpeakersEditor({ speakers, onChange }: Props) {
  // Append a blank speaker row.
  const addSpeaker = () => onChange([...speakers, { id: uid(), name: "", role: "" }]);

  // Update one field of one speaker: map the list, replace only the match.
  const editSpeaker = (id: string, patch: Partial<Speaker>) =>
    onChange(speakers.map((s) => (s.id === id ? { ...s, ...patch } : s)));

  return (
    <div>
      <div className="flex items-center justify-between">
        <label className="label">Speakers</label>
        <button onClick={addSpeaker} className="btn-secondary px-3 py-1 text-sm">+ Add speaker</button>
      </div>
      <div className="space-y-3">
        {speakers.map((speaker) => (
          <div key={speaker.id} className="flex gap-2">
            <input className="input flex-1" value={speaker.name} placeholder="Speaker name"
              onChange={(e) => editSpeaker(speaker.id, { name: e.target.value })} />
            <input className="input flex-1" value={speaker.role} placeholder="Role / title"
              onChange={(e) => editSpeaker(speaker.id, { role: e.target.value })} />
            <button onClick={() => onChange(speakers.filter((s) => s.id !== speaker.id))} className="btn-danger px-2" title="Remove">✕</button>
          </div>
        ))}
        {speakers.length === 0 && <p className="text-sm text-gray-400">No speakers yet.</p>}
      </div>
    </div>
  );
}
