"use client";

import { useEffect, useState } from "react";

const screens = [
  { name: "Editor", asset: "editor", alt: "Reel Studio editor on iPhone, showing the video preview and a timeline with clips and captions." },
  { name: "My Reels", asset: "library", alt: "Reel Studio’s My Reels screen on iPhone, showing the sample project and the app’s home controls." },
] as const;
const clips = ["First light", "The detour", "Blue hour"] as const;
const styles = [
  { name: "Classic", classes: "font-display text-4xl leading-[0.98]" },
  { name: "Bold", classes: "text-4xl font-black uppercase leading-[0.9] tracking-tight" },
  { name: "Minimal", classes: "text-lg font-semibold tracking-[0.14em]" },
] as const;
const control = "min-h-11 rounded-xl border px-3 py-2 text-sm font-semibold motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a27bd0]";
const state = (active: boolean) => active
  ? "border-[#a27bd0] bg-[#eadbf8] text-[#392254] dark:border-[#bc9bda] dark:bg-[#423054] dark:text-[#f7eafd]"
  : "border-current/15 bg-transparent text-current hover:bg-[#a27bd0]/15";

export function ReelScreens() {
  const [current, setCurrent] = useState(0);
  const screen = screens[current];
  return (
    <figure className="mx-auto w-full max-w-[330px]">
      <div className="rounded-[2.4rem] border border-[#35303e] bg-[#191721] p-2 shadow-card">
        {/* These images are captures from the iPhone simulator, not a reconstructed UI. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="block h-auto w-full rounded-[1.95rem]" src={"/reel-studio/" + screen.asset + ".jpg"}
             width="714" height="1550" fetchPriority="high" alt={screen.alt} />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2" role="group" aria-label="Reel Studio screenshots">
        {screens.map((item, i) => (
          <button key={item.asset} type="button" aria-pressed={current === i} onClick={() => setCurrent(i)}
                  className={control + " " + state(current === i)}>{item.name}</button>
        ))}
      </div>
      <figcaption className="mt-2 text-center text-xs text-mute">Captured in Reel Studio on the iPhone simulator.</figcaption>
    </figure>
  );
}

export function ReelPlayground() {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [style, setStyle] = useState(0);
  const index = Math.min(clips.length - 1, Math.floor(time / 3));

  useEffect(() => {
    if (!playing) return;
    const started = performance.now() - time * 1000;
    let tick = 0;
    const update = (now: number) => {
      const elapsed = Math.min(9, (now - started) / 1000);
      setTime(elapsed);
      if (elapsed < 9) tick = requestAnimationFrame(update);
      else setPlaying(false);
    };
    tick = requestAnimationFrame(update);
    return () => cancelAnimationFrame(tick);
    // Start from the current playhead only when playback is explicitly started.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  return (
    <section id="reel-demo" aria-labelledby="reel-demo-heading" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-14 pt-4">
      <div className="grid items-center gap-8 rounded-[2rem] border border-current/15 p-5 sm:p-8 md:grid-cols-[1fr_1fr] md:gap-14 md:p-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Try it right here</p>
          <h2 id="reel-demo-heading" className="mt-2 font-display text-4xl leading-tight">Give the reel your style.</h2>
          <p className="mt-3 max-w-md text-mute">Jump between three clips and try a different title. This little web demo uses the same sample media as the app screenshots. No upload needed.</p>
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Title style">
            {styles.map((item, i) => (
              <button type="button" key={item.name} aria-pressed={style === i} onClick={() => setStyle(i)}
                      className={control + " " + state(style === i)}>{item.name}</button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Sample clips">
            {clips.map((name, i) => (
              <button type="button" key={name} aria-pressed={index === i} onClick={() => { setPlaying(false); setTime(i * 3); }}
                      className={control + " " + state(index === i)}>{name}</button>
            ))}
          </div>
        </div>
        <div className="mx-auto w-full max-w-[288px]">
          <div role="img" aria-label={clips[index] + " sample clip, The long way home in " + styles[style].name + " type"}
               className="relative grid aspect-[9/14] place-items-center overflow-hidden rounded-2xl bg-[#302845]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="absolute inset-0 size-full object-cover" src={"/reel-studio/sample-" + index + ".jpg"} alt="" width="428" height="760" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1c1228]/60 via-transparent to-transparent" />
            <p className={"relative px-2 pt-16 text-center text-white [text-shadow:0_2px_8px_#21182b] " + styles[style].classes}>
              The long<br />way home
            </p>
          </div>
          <div className="mt-2 flex items-center gap-3">
            <button type="button" className={control + " " + state(playing)} onClick={() => {
              if (playing) setPlaying(false);
              else { if (time >= 9) setTime(0); setPlaying(true); }
            }}>{playing ? "Pause" : "Play"}</button>
            <input type="range" className="h-11 min-w-0 flex-1 accent-[#a27bd0]" min={0} max={9} step={0.1}
                   aria-label="Sample timeline" aria-valuetext={Math.floor(time) + " seconds of 9"} value={time}
                   onChange={event => { setPlaying(false); setTime(Number(event.currentTarget.value)); }} />
          </div>
        </div>
      </div>
    </section>
  );
}
