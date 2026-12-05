import { betaInterestHref } from "@/lib/apps";

export function NavCta() {
  return (
    <a
      href={betaInterestHref}
      className="inline-flex rounded-full bg-solid px-5 py-2.5 text-sm font-semibold text-solid-fg transition hover:opacity-85"
    >
      Ask about availability
    </a>
  );
}
