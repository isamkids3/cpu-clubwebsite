export type CommitteeDivisionId =
  | "all"
  | "executive-board"
  | "project-division"
  | "events-division";

export interface DivisionFilter {
  id: CommitteeDivisionId;
  label: string;
}

export interface CommitteeMember {
  id: string;
  code: string;
  name: string;
  role: string;
  division: Exclude<CommitteeDivisionId, "all">;
  /**
   * Relative path under `/public` (e.g. "/images/committee/adam-dali.jpg").
   * Leave as `null` to display the glowing neon code placeholder from the mockup.
   */
  imageSrc: string | null;
}

export const DIVISION_FILTERS: DivisionFilter[] = [
  { id: "all", label: "ALL ROLES" },
  { id: "executive-board", label: "EXECUTIVE BOARD" },
  { id: "project-division", label: "PROJECT DIVISION" },
  { id: "events-division", label: "EVENTS DIVISION" },
];

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  {
    id: "adam-dali",
    code: "C1",
    name: "Adam Dali",
    role: "PRESIDENT",
    division: "executive-board",
    imageSrc: null,
  },
  {
    id: "arash-hafiz",
    code: "C2",
    name: "Arash Hafiz",
    role: "VICE-PRESIDENT",
    division: "executive-board",
    imageSrc: null,
  },
  {
    id: "aqil-daniel",
    code: "C3",
    name: "‘Aqil Daniel",
    role: "TREASURER",
    division: "executive-board",
    imageSrc: null,
  },
  {
    id: "stephenie-yip",
    code: "C4",
    name: "Stephenie Yip",
    role: "PROJECT OFFICER",
    division: "project-division",
    imageSrc: null,
  },
  {
    id: "ainol-nazaruddin",
    code: "C5",
    name: "Ainol Nazaruddin",
    role: "EVENT OFFICER",
    division: "events-division",
    imageSrc: null,
  },
  {
    id: "muhammad-firdaus",
    code: "C6",
    name: "Muhammad Firdaus",
    role: "PROJECT EXECUTIVE",
    division: "project-division",
    imageSrc: null,
  },
  {
    id: "syafieqah-saling",
    code: "C7",
    name: "Syafieqah Saling",
    role: "EVENT EXECUTIVE",
    division: "events-division",
    imageSrc: null,
  },
  {
    id: "marcus-woo",
    code: "C8",
    name: "Marcus Woo",
    role: "EVENT EXECUTIVE",
    division: "events-division",
    imageSrc: null,
  },
];
