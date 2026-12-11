/**
 * HomeHero.tsx — Big headline section of the marketing home page ("/").
 * One-line promise, short explanation, and two calls to action: create an
 * account, or open the live demo event's public page.
 */
import Link from "next/link";

export default function HomeHero() {
  return (
    <section className="mx-auto max-w-4xl px-6 pb-16 pt-14 text-center">
      <h1 className="text-5xl font-extrabold leading-tight text-gray-900">
        Run your event end to end, <span className="text-teal-700">in one place.</span>
      </h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
        Create an event, build its landing page with a live preview, collect registrations
        with custom forms and ticket categories, and manage participants — all from one dashboard.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/signup" className="btn-primary px-7 py-3 text-lg">Start creating events</Link>
        <Link href="/e/tech-summit-2027" className="btn-secondary px-7 py-3 text-lg">See a live demo event →</Link>
      </div>
      <p className="mt-4 text-sm text-gray-400">
        Demo login: demo@addon.test / demo1234
      </p>
    </section>
  );
}
