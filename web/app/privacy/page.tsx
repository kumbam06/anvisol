import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy inquiries", robots: { index: false, follow: true } };

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-4xl">Privacy inquiries</h1>
      <p className="mt-4 text-mute">For privacy questions about an AnviLabs app, please contact the studio.</p>
      <Link href="/support/" className="mt-5 inline-block font-semibold text-accent underline underline-offset-4">Contact AnviLabs support</Link>
    </main>
  );
}
