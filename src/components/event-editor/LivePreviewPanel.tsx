/**
 * LivePreviewPanel.tsx — Right-hand column of the builder screen.
 * Sticks in place while the editor scrolls (xl screens). Shows the
 * registration-form preview on the Form tab, and the public-page preview
 * (LandingPreview — the same component visitors see) on every other tab.
 * Because it renders from the page's event state, it updates on every
 * keystroke in the editor.
 */
import { EventRecord } from "@/lib/types";
import LandingPreview from "@/components/public-event/LandingPreview";
import FormPreview from "./FormPreview";
import { Tab } from "./editorHelpers";

interface Props {
  event: EventRecord; // event being edited (current unsaved state)
  tab: Tab; // active builder tab, decides which preview to show
}

export default function LivePreviewPanel({ event, tab }: Props) {
  return (
    <div className="xl:sticky xl:top-6">
      <p className="mb-2 text-sm font-bold uppercase tracking-wide text-gray-400">
        Live preview {tab === "form" ? "— registration form" : "— public page"}
      </p>
      {tab === "form" ? <FormPreview event={event} /> : <LandingPreview event={event} />}
    </div>
  );
}
