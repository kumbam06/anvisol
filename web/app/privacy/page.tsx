import type { Metadata } from "next";
import { studio } from "@/lib/apps";

export const metadata: Metadata = {
  title: "Reel Studio Privacy Policy",
  description: "How Reel Studio handles your drafts, media, permissions, and support emails.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">AnviLabs · Reel Studio</p>
      <h1 className="mt-2 font-display text-4xl sm:text-5xl">Privacy Policy</h1>
      <p className="mt-4 text-mute">Effective December 6, 2026. This policy applies to the Reel Studio iPhone app and related support from AnviLabs.</p>
      <div className="mt-9 space-y-8 leading-relaxed">
        <section aria-labelledby="local">
          <h2 id="local" className="font-display text-2xl">Your edits stay on your device</h2>
          <p className="mt-2">Reel Studio processes your selected media on your iPhone. Drafts, imported copies, voiceovers, settings, and in-app exports are stored locally. Reel Studio does not upload that content to AnviLabs or provide cloud project storage, sync, or backup. The app has no account, advertising, analytics, or tracking and does not collect personal data from the app. Apple’s device backups and iCloud Photos follow your iPhone settings and are separate from Reel Studio.</p>
        </section>
        <section aria-labelledby="permissions">
          <h2 id="permissions" className="font-display text-2xl">Photos, Files, and microphone</h2>
          <p className="mt-2">Apple’s Photos picker shares only what you select; Reel Studio does not request full access to your library. The system file picker gives access to the items you select. Reel Studio asks for microphone access only when you choose to record a voiceover, and for add-only Photos access when needed to save an export. You can manage permissions in iPhone Settings. If you don’t allow saving to Photos, you can still use Share.</p>
        </section>
        <section aria-labelledby="sharing">
          <h2 id="sharing" className="font-display text-2xl">Saving, sharing, and deleting</h2>
          <p className="mt-2">If you share an export, the destination you choose receives that video and may handle it under its own privacy policy. If you choose Delete App, iOS removes drafts and other data kept only in Reel Studio. Reinstalling the app by itself will not recover them. Export any videos you want to keep before deleting the app. Copies saved separately to Photos or Files are not removed by deleting Reel Studio, but an exported video is not an editable draft.</p>
        </section>
        <section aria-labelledby="support">
          <h2 id="support" className="font-display text-2xl">Support and deletion requests</h2>
          <p className="mt-2">If you email AnviLabs for help, we receive your email address and the information you choose to send. We use it to reply and resolve your request. We keep support correspondence for 90 days after the issue is resolved, then delete it. To ask about your information or request earlier deletion, email <a href={'mailto:' + studio.email} className="font-semibold text-accent underline underline-offset-4">{studio.email}</a>.</p>
        </section>
      </div>
    </main>
  );
}
