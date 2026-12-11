/**
 * AgendaSection.tsx — Agenda timeline of the public event page.
 * Each agenda item is a coloured dot on a vertical line, with the time,
 * session title and optional description next to it. Items render in the
 * order the organiser arranged them in the builder.
 */
import { AgendaItem } from "@/lib/types";
import SectionHeading from "./SectionHeading";

interface Props {
  agenda: AgendaItem[]; // agenda rows from the event's landing data
  themeColor: string; // event theme colour for dots and times
}

export default function AgendaSection({ agenda, themeColor }: Props) {
  return (
    <section>
      <SectionHeading title="Agenda" themeColor={themeColor} />
      <div className="mt-5 space-y-0">
        {agenda.map((item, i) => (
          <div key={item.id} className="flex gap-4">
            {/* Timeline dot + connecting line (no line after the last item). */}
            <div className="flex flex-col items-center">
              <div className="mt-1 h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: themeColor }} />
              {i < agenda.length - 1 && <div className="w-0.5 flex-1 bg-gray-200" />}
            </div>
            {/* Session time, title and optional description. */}
            <div className="pb-6">
              <p className="text-sm font-semibold" style={{ color: themeColor }}>{item.time}</p>
              <p className="font-bold text-gray-900">{item.title}</p>
              {item.description && <p className="text-sm text-gray-500">{item.description}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
