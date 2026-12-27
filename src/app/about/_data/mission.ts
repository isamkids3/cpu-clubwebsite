export type PillarIconKey = "briefcase" | "terminal" | "community";

export interface MissionPillar {
  id: string;
  title: string;
  description: string;
  icon: PillarIconKey;
}

export const MISSION_CONTENT = {
  headlineLines: [
    "EMPOWERING",
    "STUDENT",
    "DEVELOPERS BEYOND",
    "THE CLASSROOM",
  ],
  description:
    "Computing & Programming Unplugged (CPU) is Heriot-Watt University Malaysia's student-led computer science club, dedicated to bridging the gap between classroom theory and industry reality. Built around professional development, hands-on semester projects, and peer networking, CPU empowers students of all experience levels to learn software engineering, gain direct industry exposure, and build impactful careers together.",
  ctaLabel: "JOIN THE CLUB",
  ctaHref: "https://forms.cloud.microsoft/e/nwuavVPfCB",
} as const;

export const MISSION_PILLARS: MissionPillar[] = [
  {
    id: "professional-development",
    title: "Professional Development",
    description:
      "Career talks, Industry Visits, talks and workshops to gain relevant industrial skills and exposure.",
    icon: "briefcase",
  },
  {
    id: "club-projects",
    title: "Club Projects",
    description:
      "Collaborate on semester-long team coding projects to build your resume and master software engineering.",
    icon: "terminal",
  },
  {
    id: "building-community",
    title: "Building a Community",
    description:
      "Connect with like-minded peers to build your network and foster a vibrant CS community on campus.",
    icon: "community",
  },
];

export const COMMITTEE_CTA_CONTENT = {
  heading: "Interested in joining the committee?",
  description:
    "Whether you love coding, building apps, or simply want experience in leadership, joining our committee will provide you with valuable experience.",
  ctaLabel: "DEPLOY APPLICATION",
  ctaHref: "/contact",
} as const;
