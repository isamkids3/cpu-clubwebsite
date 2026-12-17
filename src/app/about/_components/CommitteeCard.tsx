import Image from "next/image";
import type { CommitteeMember } from "../_data/committee";

interface CommitteeCardProps {
  member: CommitteeMember;
}

export function CommitteeCard({ member }: CommitteeCardProps) {
  return (
    <article className="group flex h-full w-full flex-col rounded-xl border border-[#222724] bg-[#141715] p-4 transition-all duration-200 motion-reduce:transition-none hover:-translate-y-0.5 hover:border-[#5DF957]/45 hover:bg-[#171B18] hover:shadow-[0_14px_34px_rgba(0,0,0,0.45),0_0_24px_rgba(93,249,87,0.09)]">
      {member.imageSrc ? (
        <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[#2A2D2B]">
          <Image
            src={member.imageSrc}
            alt={`${member.name}, ${member.role}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 motion-reduce:transition-none group-hover:scale-[1.02]"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="flex aspect-square w-full items-center justify-center rounded-lg bg-[#2A2D2B] transition-colors duration-200 group-hover:bg-[#2F3331]"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-[#5DF957]/25 bg-[#181C19] shadow-[0_0_26px_rgba(93,249,87,0.16)] transition-all duration-200 motion-reduce:transition-none group-hover:border-[#5DF957]/60 group-hover:shadow-[0_0_32px_rgba(93,249,87,0.3)]">
            <span className="[font-family:var(--font-zen-dots)] text-sm tracking-wider text-[#5DF957]">
              {member.code}
            </span>
          </div>
        </div>
      )}

      <hgroup className="mt-4 pb-1">
        <h3 className="[font-family:var(--font-zen-dots)] text-[15px] leading-snug text-white transition-colors duration-200 group-hover:text-[#F4FFF4]">
          {member.name}
        </h3>
        <p className="mt-1 text-[11px] font-bold tracking-[0.08em] text-[#4ADE80] uppercase">
          {member.role}
        </p>
      </hgroup>
    </article>
  );
}

export default CommitteeCard;
