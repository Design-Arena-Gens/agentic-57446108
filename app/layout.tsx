import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scene 2 — Decides to Fish",
  description:
    "Master Farmer character preparing to fish under a bright blue sky."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
