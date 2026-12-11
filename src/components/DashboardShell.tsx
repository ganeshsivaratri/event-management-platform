/**
 * DashboardShell.tsx — Layout + auth guard for all /dashboard pages.
 * On mount it asks the server "who am I?" (/api/auth/me). If nobody is
 * logged in, it redirects to /login. Otherwise it renders the top bar
 * (org name, logout) around the page content.
 */
"use client";

import { ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function DashboardShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [orgName, setOrgName] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then(async (res) => {
        if (!res.ok) {
          router.push("/login"); // not logged in -> protect the dashboard
          return;
        }
        const data = await res.json();
        setOrgName(data.org.name);
      })
      .catch(() => router.push("/login"));
  }, [router]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  if (!orgName) {
    return <main className="flex min-h-screen items-center justify-center text-gray-500">Loading…</main>;
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/dashboard" className="text-xl font-extrabold text-teal-800">EventHub</Link>
          <div className="flex items-center gap-4">
            <span className="hidden text-sm font-medium text-gray-600 sm:block">{orgName}</span>
            <Link href="/dashboard/events/new" className="btn-primary">+ New Event</Link>
            <button onClick={logout} className="btn-secondary">Log out</button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
    </div>
  );
}
