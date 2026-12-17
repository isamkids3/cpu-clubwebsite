import Link from "next/link";
import { COMMITTEE_CTA_CONTENT } from "../_data/mission";

export function CommitteeCtaBanner() {
  return (
    <section className="pt-8 pb-20 sm:pt-12 sm:pb-24">
      <div className="flex flex-col gap-6 rounded-xl border border-[#222724] bg-[#141715] px-6 py-7 transition-colors duration-200 hover:border-[#5DF957]/35 sm:px-8 sm:py-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="[font-family:var(--font-zen-dots)] text-xl leading-snug text-white sm:text-2xl">
            {COMMITTEE_CTA_CONTENT.heading}
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-[#9EA6A0] sm:text-sm">
            {COMMITTEE_CTA_CONTENT.description}
          </p>
        </div>

        <Link
          href={COMMITTEE_CTA_CONTENT.ctaHref}
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-[4px] bg-[#5DF957] px-5 py-3 text-xs font-bold tracking-[0.08em] text-[#071107] uppercase whitespace-nowrap transition-all duration-200 motion-reduce:transition-none hover:bg-[#75FF70] hover:shadow-[0_0_24px_rgba(93,249,87,0.35)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#5DF957]"
        >
          {COMMITTEE_CTA_CONTENT.ctaLabel}
        </Link>
      </div>
    </section>
  );
}

export default CommitteeCtaBanner;
