/**
 * FeatureGrid.tsx — Grid of feature cards on the marketing home page.
 * The FEATURES list is plain data; the component just maps it to cards,
 * so adding a feature later means adding one entry to the list.
 */

// The six headline features, shown as cards under the hero.
const FEATURES = [
  { icon: "🎨", title: "Landing Page Builder", text: "Design a beautiful public event page with live preview — hero, agenda, speakers and theme colours." },
  { icon: "📝", title: "Dynamic Registration Forms", text: "Add your own fields — text, phone, dropdowns, checkboxes — no coding needed." },
  { icon: "🎟️", title: "Ticket Categories", text: "Early bird, regular, student — set prices and quantities; sold-out is handled automatically." },
  { icon: "👥", title: "Participant Management", text: "Search, filter and export all registrants to CSV in one click." },
  { icon: "🔗", title: "Shareable Public Link", text: "Every event gets its own /e/your-event page. Participants register without an account." },
  { icon: "📊", title: "Live Dashboard", text: "Registrations, tickets sold and revenue for every event at a glance." },
];

export default function FeatureGrid() {
  return (
    <section className="mx-auto grid max-w-6xl gap-5 px-6 pb-20 sm:grid-cols-2 lg:grid-cols-3">
      {FEATURES.map((f) => (
        <div key={f.title} className="card">
          <p className="text-3xl">{f.icon}</p>
          <h2 className="mt-3 text-lg font-bold">{f.title}</h2>
          <p className="mt-1 text-gray-600">{f.text}</p>
        </div>
      ))}
    </section>
  );
}
