/**
 * types.ts (dashboard) — Shape of one event as returned by GET /api/events.
 * The API returns the event's basic fields plus computed stats
 * (registrations, tickets sold, revenue), which the dashboard parts
 * (StatsCards, RegistrationsChart, EventCard) all read from.
 */
export interface EventWithStats {
  id: string;
  slug: string;
  title: string;
  date: string;
  venue: string;
  themeColor: string;
  status: "draft" | "published";
  stats: { registrations: number; ticketsSold: number; revenue: number };
}
