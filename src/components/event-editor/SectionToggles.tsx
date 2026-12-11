/**
 * SectionToggles.tsx — Show/hide checkboxes in the Landing Page Builder
 * tab. Each checkbox flips one flag in landing.show, and the preview
 * (and later the public page) hides or shows that section immediately.
 */
"use client";

import { LandingPage } from "@/lib/types";

interface Props {
  landing: LandingPage;
  updateLanding: (patch: Partial<LandingPage>) => void;
}

export default function SectionToggles({ landing, updateLanding }: Props) {
  return (
    <div>
      <label className="label">Show / hide sections</label>
      <div className="flex flex-wrap gap-4">
        {(["about", "agenda", "speakers", "venue"] as const).map((section) => (
          <label key={section} className="flex cursor-pointer items-center gap-2 text-sm font-medium capitalize">
            <input
              type="checkbox"
              checked={landing.show[section]}
              // Copy the show object and flip only this section's flag.
              onChange={(e) => updateLanding({ show: { ...landing.show, [section]: e.target.checked } })}
              className="h-4 w-4 accent-teal-700"
            />
            {section}
          </label>
        ))}
      </div>
    </div>
  );
}
