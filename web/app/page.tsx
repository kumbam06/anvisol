import { AboutSection } from "@/components/AboutSection";
import { FeatureGrid } from "@/components/FeatureGrid";
import { ReelPlayground, ReelScreens } from "@/components/PhoneMock";
import { StoreActions } from "@/components/StoreActions";

export default function HomePage() {
  return (
    <main>
      <section id="reel-studio" className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-12 pt-12 md:grid-cols-2 md:gap-16 md:pt-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Reel Studio for iPhone</p>
          <h1 className="mt-3 max-w-xl font-display text-5xl leading-[1.02] md:text-6xl">
            Make a reel worth making again.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-mute">
            Cut photos and clips together, add your titles and audio, then reuse the edit the next time you shoot.
          </p>
          <p className="mt-5 text-sm font-semibold text-accent">In development · Not on the App Store yet</p>
          <StoreActions className="mt-4" />
          <a className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-accent underline decoration-current/40 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4" href="#reel-demo">
            Try the reel demo <span aria-hidden="true">↓</span>
          </a>
        </div>
        <ReelScreens />
      </section>
      <ReelPlayground />
      <FeatureGrid />
      <AboutSection />
    </main>
  );
}
