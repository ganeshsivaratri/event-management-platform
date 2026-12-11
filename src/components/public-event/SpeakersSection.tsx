/**
 * SpeakersSection.tsx — Speaker cards grid of the public event page.
 * Each speaker gets a card with an avatar circle (their initial letter
 * on the theme colour), their name and their role.
 */
import { Speaker } from "@/lib/types";
import SectionHeading from "./SectionHeading";

interface Props {
  speakers: Speaker[]; // speakers from the event's landing data
  themeColor: string; // event theme colour for the avatar circles
}

export default function SpeakersSection({ speakers, themeColor }: Props) {
  return (
    <section>
      <SectionHeading title="Speakers" themeColor={themeColor} />
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {speakers.map((speaker) => (
          <div key={speaker.id} className="rounded-xl bg-gray-50 p-5 text-center ring-1 ring-gray-100">
            {/* Avatar circle with the speaker's initial letter. */}
            <div
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-full text-xl font-bold text-white"
              style={{ backgroundColor: themeColor }}
            >
              {speaker.name.charAt(0).toUpperCase() || "?"}
            </div>
            <p className="mt-3 font-bold text-gray-900">{speaker.name}</p>
            <p className="text-sm text-gray-500">{speaker.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
