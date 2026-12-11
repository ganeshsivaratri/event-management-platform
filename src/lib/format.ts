/**
 * format.ts — Small display-formatting helpers shared by many screens.
 * Keeping them here means the dashboard, the public page and the success
 * ticket all format dates in exactly the same way.
 */

// Formats "2027-01-18" as "18 January 2027" for display.
// An empty date becomes "Date to be announced" instead of crashing.
export function formatDate(date: string): string {
  if (!date) return "Date to be announced";
  // Append T00:00:00 so the date is parsed in local time, not UTC
  // (UTC parsing could shift the day backwards in some timezones).
  const d = new Date(date + "T00:00:00");
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}
