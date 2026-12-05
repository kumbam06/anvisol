import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "App license", robots: { index: false, follow: true } };

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-4xl">App license</h1>
      <p className="mt-4 text-mute">Reel Studio is in development and is not yet available on the App Store.</p>
      <a className="mt-5 block font-semibold text-accent underline underline-offset-4" href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Read Apple’s standard app license</a>
      <Link className="mt-4 inline-block text-accent underline underline-offset-4" href="/support/">Contact AnviLabs</Link>
    </main>
  );
}
