/**
 * HomeHeader.tsx — Top navigation bar of the marketing home page ("/").
 * Logo on the left, Log in / Create free account buttons on the right.
 */
import Link from "next/link";

export default function HomeHeader() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
      <p className="text-2xl font-extrabold text-teal-800">EventHub</p>
      <div className="flex gap-3">
        <Link href="/login" className="btn-secondary">Log in</Link>
        <Link href="/signup" className="btn-primary">Create free account</Link>
      </div>
    </header>
  );
}
