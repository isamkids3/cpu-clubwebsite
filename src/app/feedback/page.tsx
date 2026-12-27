import type { Metadata } from "next";
import { Play, Zen_Dots } from "next/font/google";
import FeedbackForm from "./_components/FeedbackForm";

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
  title: "Feedback | CPU Club",
  description:
    "Tell us what you think about our events and projects.",
};

export default function FeedbackPage() {
  return (
    <div
      className={`${play.className} flex min-h-[calc(100vh-140px)] flex-col items-center justify-center bg-[#1e1e1e] px-4 py-16 text-[#f3f3f3]`}
    >
      <h1 className={`${zenDots.className} text-center text-4xl sm:text-6xl`}>
        Feedback
      </h1>
      <p className="mt-4 text-center text-xl font-bold sm:text-2xl">
        Tell us <span className="text-[#00ff66]">WATT</span> you think.
      </p>
      <FeedbackForm />
    </div>
  );
}