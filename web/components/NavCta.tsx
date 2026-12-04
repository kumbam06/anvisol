import { betaInterestHref } from "@/lib/apps";

export function NavCta() {
  return (
    <a
      href={betaInterestHref}
      className="inline-flex rounded-full bg-solid px-5 py-2.5 text-sm font-semibold text-solid-fg transition hover:bg-accent hover:text-white"
    >
      Email me about the beta
    </a>
  );
}
