/**
 * LandingPreview.tsx — Renders a polished public event page from event data.
 *
 * This ONE component is used in two places:
 *   1. Inside the builder, as the live preview (updates as you type).
 *   2. On the public page /e/[slug], as the real published page.
 * Because both use the same component, "what you see in the builder is
 * exactly what visitors get" — a key selling point of the builder.
 *
 * The page itself is built from small section parts (hero, about, agenda,
 * speakers), each in its own file in this folder. This component only
 * decides WHICH sections are visible (the organiser's show/hide toggles)
 * and connects the parts together.
 */
import { EventRecord } from "@/lib/types";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import AgendaSection from "./AgendaSection";
import SpeakersSection from "./SpeakersSection";

export default function LandingPreview({ event }: { event: EventRecord }) {
  const { landing, themeColor } = event;
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200">
      {/* ---------- Hero section: solid theme colour, big title ---------- */}
      <HeroSection event={event} />

      <div className="space-y-12 px-6 py-10 sm:px-12">
        {/* ---------- About section (toggleable) ---------- */}
        {landing.show.about && landing.about && (
          <AboutSection about={landing.about} themeColor={themeColor} />
        )}

        {/* ---------- Agenda section (toggleable) ---------- */}
        {landing.show.agenda && landing.agenda.length > 0 && (
          <AgendaSection agenda={landing.agenda} themeColor={themeColor} />
        )}

        {/* ---------- Speakers section (toggleable) ---------- */}
        {landing.show.speakers && landing.speakers.length > 0 && (
          <SpeakersSection speakers={landing.speakers} themeColor={themeColor} />
        )}
      </div>
    </div>
  );
}
