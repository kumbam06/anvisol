import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { studio, supportHref } from "@/lib/apps";

export const metadata: Metadata = { title: "Reel Studio Support" };

export default function SupportPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">AnviLabs support</p>
      <h1 className="mt-2 font-display text-5xl">Reel Studio support</h1>
      <p className="mt-4 text-mute">Questions about Reel Studio or its release? Email the AnviLabs studio inbox. Reel Studio is in development and is not on the App Store yet.</p>
      <a className="mt-8 flex w-fit items-center gap-3 rounded-2xl border border-line bg-paper p-5 shadow-card" href={supportHref}>
        <Mail aria-hidden="true" className="text-accent" />
        <span><strong className="block">Email Reel Studio support</strong><span className="text-sm text-mute">{studio.email}</span></span>
      </a>
    </main>
  );
}
