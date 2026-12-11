/**
 * RegistrationsChart.tsx — Simple bar chart of registrations per event,
 * drawn with pure CSS (no chart library). Each bar's width is the event's
 * registrations as a percentage of the biggest event's registrations,
 * and the bar uses that event's theme colour.
 */
import { EventWithStats } from "./types";

export default function RegistrationsChart({ events }: { events: EventWithStats[] }) {
  // The largest registration count sets the 100% width. Math.max with a
  // floor of 1 avoids dividing by zero when nothing has registrations yet.
  const maxRegistrations = Math.max(1, ...events.map((e) => e.stats.registrations));

  return (
    <div className="card mt-6">
      <h2 className="font-bold">Registrations per event</h2>
      <div className="mt-4 space-y-3">
        {events.map((event) => (
          <div key={event.id} className="flex items-center gap-3">
            {/* Event title (truncated if long). */}
            <span className="w-40 shrink-0 truncate text-sm text-gray-600">{event.title}</span>
            {/* Grey track with the coloured bar inside it. */}
            <div className="h-5 flex-1 rounded bg-gray-100">
              <div
                className="h-5 rounded transition-all"
                style={{ width: `${(event.stats.registrations / maxRegistrations) * 100}%`, backgroundColor: event.themeColor, minWidth: event.stats.registrations ? 24 : 0 }}
              />
            </div>
            {/* Exact count at the end of the bar. */}
            <span className="w-8 text-sm font-bold">{event.stats.registrations}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
