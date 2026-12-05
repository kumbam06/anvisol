import { betaInterestHref } from "@/lib/apps";

type Props = {
  className?: string;
};

export function StoreActions({ className = "" }: Props) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a
        href={betaInterestHref}
        className="rounded-full bg-solid px-5 py-3 text-sm font-semibold text-solid-fg shadow-card transition hover:-translate-y-0.5"
      >
        Ask about availability
      </a>
    </div>
  );
}
