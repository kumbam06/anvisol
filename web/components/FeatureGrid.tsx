import { Clapperboard, Copy, Type } from "lucide-react";

const features = [
  { icon: Clapperboard, title: "Cut the story together", body: "Arrange your photos and videos, trim clips, and add a transition where two clips meet." },
  { icon: Type, title: "Give it a voice", body: "Layer titles and audio on the timeline. Start with a title style or get editable wording ideas on your device." },
  { icon: Copy, title: "Keep the edit, swap the clips", body: "Make a separate copy of a reel and replace its footage while keeping the framing, text, audio and timing." }
];

export function FeatureGrid() {
  return (
    <section id="features" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-20 pt-12">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">The editor</p>
      <h2 className="mt-2 font-display text-4xl">From camera roll to finished reel</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {features.map(({ icon: Icon, title, body }) => (
          <article key={title} className="rounded-3xl border border-line bg-paper p-6 shadow-card">
            <Icon aria-hidden="true" className="text-accent" size={28} strokeWidth={1.6} />
            <h3 className="mt-5 font-display text-2xl leading-tight">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-mute">{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
