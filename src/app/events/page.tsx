import EventsContent from "./_components/EventsContent";
import { Zen_Dots, Play } from "next/font/google";

const zenDots = Zen_Dots({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-zen-dots",
});

const play = Play({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-play",
});

export default function EventsPage() {
  return (
    <div className={`${zenDots.variable} ${play.variable} [font-family:var(--font-play)]`}>
      <EventsContent />
    </div>
  );
}
