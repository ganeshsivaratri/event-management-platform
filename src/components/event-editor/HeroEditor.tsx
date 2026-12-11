/**
 * HeroEditor.tsx — Text fields at the top of the Landing Page Builder
 * tab: hero title, hero subtitle and the about-section text. These map
 * directly to the hero banner and about block of the public page.
 */
"use client";

import { LandingPage } from "@/lib/types";

interface Props {
  landing: LandingPage;
  updateLanding: (patch: Partial<LandingPage>) => void;
}

export default function HeroEditor({ landing, updateLanding }: Props) {
  return (
    <>
      <div><label className="label">Hero title</label>
        <input className="input" value={landing.heroTitle} onChange={(e) => updateLanding({ heroTitle: e.target.value })} /></div>
      <div><label className="label">Hero subtitle</label>
        <input className="input" value={landing.heroSubtitle} onChange={(e) => updateLanding({ heroSubtitle: e.target.value })} /></div>
      <div><label className="label">About section</label>
        <textarea className="input" rows={4} value={landing.about} onChange={(e) => updateLanding({ about: e.target.value })} /></div>
    </>
  );
}
