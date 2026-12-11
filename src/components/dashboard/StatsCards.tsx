/**
 * StatsCards.tsx — The three total cards at the top of the dashboard:
 * total events, total registrations and total revenue across all events.
 * The page computes the totals; this component only displays them.
 */
interface Props {
  totalEvents: number;
  totalRegistrations: number;
  totalRevenue: number; // in rupees
}

export default function StatsCards({ totalEvents, totalRegistrations, totalRevenue }: Props) {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-3">
      <div className="card"><p className="text-sm font-medium text-gray-500">Total events</p><p className="mt-1 text-3xl font-extrabold">{totalEvents}</p></div>
      <div className="card"><p className="text-sm font-medium text-gray-500">Total registrations</p><p className="mt-1 text-3xl font-extrabold">{totalRegistrations}</p></div>
      {/* toLocaleString("en-IN") gives Indian comma style, e.g. ₹1,50,000. */}
      <div className="card"><p className="text-sm font-medium text-gray-500">Total revenue</p><p className="mt-1 text-3xl font-extrabold">₹{totalRevenue.toLocaleString("en-IN")}</p></div>
    </div>
  );
}
