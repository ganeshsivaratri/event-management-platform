/**
 * LandingBuilder.tsx — Builder tab 2: the Landing Page Builder.
 * This part only CONNECTS the smaller editor parts in order:
 *   HeroEditor (hero + about text) → SectionToggles (show/hide) →
 *   AgendaEditor (agenda list) → SpeakersEditor (speakers list).
 * All edits flow up through updateLanding into the page's event state,
 * which is what makes the live preview update on every keystroke.
 */
"use client";

import { LandingPage } from "@/lib/types";
import HeroEditor from "./HeroEditor";
import SectionToggles from "./SectionToggles";
import AgendaEditor from "./AgendaEditor";
import SpeakersEditor from "./SpeakersEditor";

interface Props {
  landing: LandingPage;
  updateLanding: (patch: Partial<LandingPage>) => void;
}

export default function LandingBuilder({ landing, updateLanding }: Props) {
  return (
    <>
      <HeroEditor landing={landing} updateLanding={updateLanding} />
      <SectionToggles landing={landing} updateLanding={updateLanding} />
      <AgendaEditor agenda={landing.agenda} onChange={(agenda) => updateLanding({ agenda })} />
      <SpeakersEditor speakers={landing.speakers} onChange={(speakers) => updateLanding({ speakers })} />
    </>
  );
}
