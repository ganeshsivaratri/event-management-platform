/**
 * EditorTabs.tsx — The four tab buttons of the builder screen:
 * 1. Event Details, 2. Landing Page Builder, 3. Registration Form,
 * 4. Tickets. The page holds the active tab in state; clicking a button
 * reports the new tab through onTabChange.
 */
"use client";

import { Tab } from "./editorHelpers";

// Tab keys with their button labels, in display order.
const TABS: [Tab, string][] = [
  ["details", "1. Event Details"],
  ["landing", "2. Landing Page Builder"],
  ["form", "3. Registration Form"],
  ["tickets", "4. Tickets"],
];

interface Props {
  tab: Tab; // currently active tab
  onTabChange: (tab: Tab) => void;
}

export default function EditorTabs({ tab, onTabChange }: Props) {
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {TABS.map(([key, label]) => (
        <button
          key={key}
          onClick={() => onTabChange(key)}
          // Active tab is filled teal; inactive tabs are white with a ring.
          className={`rounded-lg px-4 py-2 font-semibold ${tab === key ? "bg-teal-700 text-white" : "bg-white text-gray-600 ring-1 ring-gray-300"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
