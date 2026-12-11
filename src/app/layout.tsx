/**
 * layout.tsx — Root layout wrapping every page.
 * Sets the page title/metadata and loads global CSS.
 */
import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "EventHub — Event Management & Registration Platform",
  description: "Create events, build landing pages, and manage registrations.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
