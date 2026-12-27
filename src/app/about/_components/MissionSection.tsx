import Link from "next/link";
import {
  MISSION_CONTENT,
  MISSION_PILLARS,
  type PillarIconKey,
} from "../_data/mission";

function PillarIcon({ icon }: { icon: PillarIconKey }) {
  switch (icon) {
    case "briefcase":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <path d="M3 12h18" />
        </svg>
      );
    case "terminal":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="m7.5 10 3 2.5-3 2.5" />
          <path d="M13 15h3.5" />
        </svg>
      );
    case "community":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="3.2" />
          <path d="M22 21v-2a3.5 3.5 0 0 0-2.6-3.4" />
          <path d="M16.5 4.1a3.2 3.2 0 0 1 0 5.8" />
        </svg>
      );
  }
}

export function MissionSection() {
  return (
    <section className="relative pt-14 pb-20 sm:pt-20 sm:pb-24">
      <div className="max-w-4xl">
        <h1 className="[font-family:var(--font-zen-dots)] text-[1.9rem] leading-[1.15] tracking-tight text-white uppercase sm:text-5xl sm:leading-[1.12] lg:text-[3.35rem]">
          {MISSION_CONTENT.headlineLines.map((line, index) => (
            <span key={line} className="block">
              {line}
              {index < MISSION_CONTENT.headlineLines.length - 1 ? " " : null}
            </span>
          ))}
        </h1>

        <p className="mt-6 max-w-2xl text-sm leading-[1.7] text-[#B8C1BA] sm:text-[15px]">
          {MISSION_CONTENT.description}
        </p>

        <div className="mt-7">
          <Link
            href={MISSION_CONTENT.ctaHref}
            className="inline-flex min-h-10 items-center justify-center rounded-[4px] bg-[#5DF957] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-[#071107] uppercase transition-all duration-200 motion-reduce:transition-none hover:bg-[#75FF70] hover:shadow-[0_0_24px_rgba(93,249,87,0.35)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#5DF957]"
          >
            {MISSION_CONTENT.ctaLabel}
          </Link>
        </div>
      </div>

      <ul
        role="list"
        className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3"
      >
        {MISSION_PILLARS.map((pillar) => (
          <li key={pillar.id} className="flex">
            <article className="group flex w-full flex-col items-center rounded-xl border border-[#222724] bg-[#141715]/95 p-6 text-center transition-all duration-200 motion-reduce:transition-none hover:border-[#5DF957]/45 hover:bg-[#171B18] hover:shadow-[0_12px_32px_rgba(0,0,0,0.45),0_0_24px_rgba(93,249,87,0.08)] sm:p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#5DF957]/20 bg-[#1B221D] text-[#5DF957] shadow-[0_0_26px_rgba(93,249,87,0.2)] transition-all duration-200 motion-reduce:transition-none group-hover:border-[#5DF957]/55 group-hover:shadow-[0_0_32px_rgba(93,249,87,0.35)]">
                <PillarIcon icon={pillar.icon} />
              </div>

              <h2 className="mt-6 [font-family:var(--font-zen-dots)] text-base leading-snug text-white sm:text-[17px]">
                {pillar.title}
              </h2>

              <div className="mt-5 flex w-full flex-1 items-center justify-center rounded-lg border border-white/[0.04] bg-[#1A1D1B]/90 px-4 py-4">
                <p className="text-xs leading-[1.65] text-[#A4ACA6] sm:text-[13px]">
                  {pillar.description}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MissionSection;
