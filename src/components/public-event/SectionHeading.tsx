/**
 * SectionHeading.tsx — Heading + coloured underline bar for one section
 * of the public event page (About / Agenda / Speakers all use it, so the
 * three sections always look consistent).
 */
interface Props {
  title: string; // e.g. "About this event"
  themeColor: string; // event theme colour, used for the underline bar
}

export default function SectionHeading({ title, themeColor }: Props) {
  return (
    <>
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      {/* Short underline bar in the event's theme colour. */}
      <div className="mt-2 h-1 w-14 rounded" style={{ backgroundColor: themeColor }} />
    </>
  );
}
