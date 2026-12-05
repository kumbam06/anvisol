import Link from "next/link";
import { reelStudio } from "@/lib/apps";

export function AppHub() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 pt-8">
      <article className="max-w-xl rounded-3xl border border-line bg-paper p-6 shadow-card">
        <p className="text-sm font-semibold text-accent">{reelStudio.status} · {reelStudio.platform}</p>
        <h2 className="mt-3 font-display text-3xl">{reelStudio.name}</h2>
        <p className="mt-3 text-mute">{reelStudio.summary}</p>
        <Link href="/#reel-studio" className="mt-6 inline-block font-semibold text-accent underline underline-offset-4">
          Explore Reel Studio
        </Link>
      </article>
    </section>
  );
}
