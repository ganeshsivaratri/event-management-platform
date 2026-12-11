/**
 * HeroSection.tsx — Top banner of the public event page.
 * Solid theme-colour background with the date, big hero title, subtitle
 * and (if the organiser left the venue toggle on) a venue pill.
 * Rendered by LandingPreview, so it appears identically in the builder
 * live preview and on the real public page.
 */
import { EventRecord } from "@/lib/types";
import { formatDate } from "@/lib/format";

export default function HeroSection({ event }: { event: EventRecord }) {
  const { landing, themeColor } = event;
  return (
    <div className="px-6 py-14 text-center text-white sm:px-12" style={{ backgroundColor: themeColor }}>
      {/* Date + time line, small and spaced out. */}
      <p className="text-sm font-semibold uppercase tracking-widest opacity-80">
        {formatDate(event.date)}{event.time ? ` · ${event.time}` : ""}
      </p>
      {/* Hero title from the builder; falls back to the event title. */}
      <h1 className="mx-auto mt-3 max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">
        {landing.heroTitle || event.title}
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-lg opacity-90">{landing.heroSubtitle}</p>
      {/* Venue pill — only when the toggle is on AND a venue is set. */}
      {landing.show.venue && event.venue && (
        <p className="mt-6 inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium">
          📍 {event.venue}
        </p>
      )}
    </div>
  );
}
