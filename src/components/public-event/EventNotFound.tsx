/**
 * EventNotFound.tsx — Shown on /e/[slug] when the event does not exist
 * or is still a draft (drafts are never public). Offers a way back home.
 */
import Link from "next/link";

export default function EventNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="text-5xl">🎟️</p>
      <h1 className="mt-4 text-2xl font-extrabold">Event not found</h1>
      <p className="mt-2 text-gray-500">This event may still be in draft, or the link is incorrect.</p>
      <Link href="/" className="btn-primary mt-6">Go to EventHub home</Link>
    </main>
  );
}
