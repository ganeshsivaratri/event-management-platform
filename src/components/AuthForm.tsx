/**
 * AuthForm.tsx — Shared login/signup form.
 * The `mode` prop switches the fields and the API endpoint, so login and
 * signup pages stay tiny and the form logic exists only once.
 */
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    // Call the matching API route; on success the server sets the session cookie.
    const res = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "Something went wrong. Please try again.");
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="card w-full max-w-md">
        <Link href="/" className="text-xl font-extrabold text-teal-800">EventHub</Link>
        <h1 className="mt-4 text-2xl font-bold">
          {mode === "signup" ? "Create your organisation account" : "Welcome back"}
        </h1>
        <p className="mt-1 text-gray-500">
          {mode === "signup" ? "Start creating events in minutes." : "Log in to manage your events."}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === "signup" && (
            <div>
              <label className="label">Organisation name</label>
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. SintraX Creations" required />
            </div>
          )}
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@organisation.com" required />
          </div>
          <div>
            <label className="label">Password</label>
            <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Minimum 6 characters" required />
          </div>
          {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>}
          <button className="btn-primary w-full py-3" disabled={loading}>
            {loading ? "Please wait…" : mode === "signup" ? "Create account" : "Log in"}
          </button>
        </form>

        {mode === "login" ? (
          <>
            <p className="mt-4 rounded-lg bg-teal-50 px-3 py-2 text-center text-sm text-teal-800">
              Demo account — <b>demo@addon.test</b> / <b>demo1234</b>
            </p>
            <p className="mt-4 text-center text-sm text-gray-500">
              New here? <Link href="/signup" className="font-semibold text-teal-700">Create an account</Link>
            </p>
          </>
        ) : (
          <p className="mt-4 text-center text-sm text-gray-500">
            Already have an account? <Link href="/login" className="font-semibold text-teal-700">Log in</Link>
          </p>
        )}
      </div>
    </main>
  );
}
