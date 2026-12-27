import type { Metadata } from "next";
import { Play, Zen_Dots } from "next/font/google";
import ContactForm from "./_components/ContactForm";

const zenDots = Zen_Dots({ weight: "400", subsets: ["latin"] });
const play = Play({ weight: ["400", "700"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Contact Us | CPU Club",
};

export default function ContactPage() {
  return (
    <div
      className={`${play.className} flex min-h-[calc(100vh-140px)] flex-col items-center justify-center bg-[#0d0e11] bg-[radial-gradient(ellipse_at_top_left,rgba(20,174,92,0.12),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(20,174,92,0.08),transparent_50%)] px-4 py-16`}
    >
      <h1
        className={`${zenDots.className} mb-10 text-center text-3xl uppercase text-[#eefdec] sm:text-5xl`}
      >
        Contact Us
      </h1>
      <ContactForm />
    </div>
  );
}