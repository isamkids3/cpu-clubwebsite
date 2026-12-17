import type { Metadata } from "next";
import { Play, Zen_Dots } from "next/font/google";
import MissionSection from "./_components/MissionSection";
import CommitteeSection from "./_components/CommitteeSection";
import CommitteeCtaBanner from "./_components/CommitteeCtaBanner";

const zenDots = Zen_Dots({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-zen-dots",
  display: "swap",
});

const play = Play({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-play",
  display: "swap",
});

export const metadata: Metadata = {
  title: "About Us | CPU Club",
  description:
    "Learn about Computing & Programming Unplugged (CPU) at Heriot-Watt University Malaysia, our mission, core pillars, and Executive Committee.",
};

export default function AboutPage() {
  return (
    <div
      className={`${zenDots.variable} ${play.variable} relative overflow-x-clip bg-[#0B0D0C] text-white [font-family:var(--font-play)]`}
    >
      {/* Subtle atmospheric green glow matching the Figma backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(93,249,87,0.11)_0%,rgba(22,163,74,0.04)_45%,transparent_72%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <MissionSection />
        <CommitteeSection />
        <CommitteeCtaBanner />
      </div>
    </div>
  );
}
