/**
 * AboutSection.tsx — "About this event" text block of the public page.
 * LandingPreview only renders this when the organiser's about toggle is
 * on and the about text is not empty.
 */
import SectionHeading from "./SectionHeading";

interface Props {
  about: string; // the about text written in the builder
  themeColor: string; // event theme colour for the heading bar
}

export default function AboutSection({ about, themeColor }: Props) {
  return (
    <section>
      <SectionHeading title="About this event" themeColor={themeColor} />
      <p className="mt-4 leading-relaxed text-gray-600">{about}</p>
    </section>
  );
}
