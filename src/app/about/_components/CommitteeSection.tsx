"use client";

import { useState } from "react";
import {
  COMMITTEE_MEMBERS,
  DIVISION_FILTERS,
  type CommitteeDivisionId,
} from "../_data/committee";
import CommitteeCard from "./CommitteeCard";

export function CommitteeSection() {
  const [activeDivision, setActiveDivision] =
    useState<CommitteeDivisionId>("all");

  const filteredMembers =
    activeDivision === "all"
      ? COMMITTEE_MEMBERS
      : COMMITTEE_MEMBERS.filter(
          (member) => member.division === activeDivision
        );

  const activeFilterLabel =
    DIVISION_FILTERS.find((filter) => filter.id === activeDivision)?.label ??
    "ALL ROLES";

  return (
    <section className="py-12 sm:py-16">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <h2 className="[font-family:var(--font-zen-dots)] text-2xl leading-[1.2] tracking-tight text-white uppercase sm:text-3xl lg:text-[2rem]">
            EXECUTIVE COMMITTEE //
            <br />
            LEADERSHIP SQUAD
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-[#9EA6A0] sm:text-sm">
            Selected directors commanding club operations, technical direction,
            fiscal governance, and community engagements.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter executive committee by division"
          className="flex flex-wrap gap-2 lg:max-w-[330px]"
        >
          {DIVISION_FILTERS.map((filter) => {
            const isActive = activeDivision === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveDivision(filter.id)}
                className={`min-h-9 cursor-pointer rounded-[4px] border px-3.5 py-2 text-[11px] font-bold tracking-[0.06em] uppercase transition-all duration-200 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5DF957] ${
                  isActive
                    ? "border-[#5DF957] bg-[#5DF957] text-[#071107] shadow-[0_0_18px_rgba(93,249,87,0.28)]"
                    : "border-[#272D29] bg-[#181C19] text-[#B8C1BA] hover:border-[#5DF957]/50 hover:text-white"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Showing {filteredMembers.length} committee{" "}
        {filteredMembers.length === 1 ? "member" : "members"} for{" "}
        {activeFilterLabel}.
      </p>

      <ul
        role="list"
        className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {filteredMembers.map((member) => (
          <li key={member.id} className="flex">
            <CommitteeCard member={member} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default CommitteeSection;
