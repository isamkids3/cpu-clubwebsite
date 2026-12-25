import Image from "next/image";

type EventStatus = "Upcoming" | "Past";

type ClubEvent = {
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  status: EventStatus;
  accent: "lime" | "green" | "mint";
  image?: string;
};

const EVENTS: ClubEvent[] = [
  {
    title: "Web Development Workshop",
    date: "28 February 2026",
    time: "2:00 PM - 5:00 PM",
    location: "Lab 2.09",
    description:
      "Build a complete responsive website using modern web technologies in this hands-on beginner-friendly workshop.",
    status: "Upcoming",
    accent: "lime",
  },
  {
    title: "Python Coding Challenge",
    date: "14 March 2026",
    time: "10:00 AM - 1:00 PM",
    location: "Computer Lab",
    description:
      "Put your problem-solving skills to the test in a friendly coding challenge with prizes and great competition.",
    status: "Upcoming",
    accent: "green",
  },
  {
    title: "Tech Industry Talk",
    date: "21 March 2026",
    time: "3:00 PM - 4:30 PM",
    location: "Auditorium",
    description:
      "Hear from industry professionals about career paths, emerging technology and how to prepare for the workplace.",
    status: "Upcoming",
    accent: "mint",
  },
  {
    title: "Introduction to Git & GitHub",
    date: "30 January 2026",
    time: "2:00 PM - 4:00 PM",
    location: "Lab 2.11",
    description:
      "A practical introduction to version control, collaboration and open-source workflows for every experience level.",
    status: "Past",
    accent: "lime",
  },
];

const ACCENT_STYLES = {
  lime: "border-[#b7ff42] bg-[#b7ff42] text-[#07100a]",
  green: "border-[#72df87] bg-[#72df87] text-[#07100a]",
  mint: "border-[#9ef6bd] bg-[#9ef6bd] text-[#07100a]",
};

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4">
      <path d="M7 3V6M17 3V6M4 9H20M5 5H19C19.5523 5 20 5.44772 20 6V19C20 19.5523 19.5523 20 19 20H5C4.44772 20 4 19.5523 4 19V6C4 5.44772 4.44772 5 5 5Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 7V12L15.5 14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4">
      <path d="M18 10C18 14.6 12 20 12 20C12 20 6 14.6 6 10C6 6.68629 8.68629 4 12 4C15.3137 4 18 6.68629 18 10Z" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="10" r="2" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export default function EventsContent() {
  return (
    <section className="relative isolate min-h-[calc(100vh-140px)] overflow-hidden bg-[#050806] px-5 py-16 text-[#f3f7f4] sm:px-8 lg:px-12 lg:py-20">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_86%_8%,rgba(75,255,132,0.18),transparent_23%),radial-gradient(circle_at_12%_78%,rgba(35,180,83,0.12),transparent_28%),linear-gradient(145deg,#050806_0%,#07100a_58%,#030504_100%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(rgba(170,255,194,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(170,255,194,0.8)_1px,transparent_1px)] [background-size:48px_48px]" />

      <div className="mx-auto max-w-[1180px]">
        <header className="mb-10 flex flex-col gap-6 border-b border-[#28332c] pb-9 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-[#75e894]">
              CPU Club / Schedule
            </p>
            <h1 className="[font-family:var(--font-zen-dots)] text-5xl leading-tight sm:text-6xl">
              Events
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#adb8b0]">
              Join us for workshops, competitions and talks designed to help
              you learn, connect and grow with the tech community.
            </p>
          </div>

          <div className="flex w-fit rounded-full border border-[#2b3a30] bg-[#0a100c] p-1" aria-label="Event filters">
            <button type="button" className="rounded-full bg-[#78ed90] px-5 py-2.5 text-sm font-bold text-[#07100a]">
              All
            </button>
            <button type="button" className="rounded-full px-5 py-2.5 text-sm font-semibold text-[#9ea9a1]">
              Upcoming
            </button>
            <button type="button" className="rounded-full px-5 py-2.5 text-sm font-semibold text-[#9ea9a1]">
              Past
            </button>
          </div>
        </header>

        <div className="grid gap-5 md:grid-cols-2">
          {EVENTS.map((event) => (
            <article
              key={event.title}
              className="group overflow-hidden rounded-[16px] border border-[#26352b] bg-[#0a100c]/95 shadow-[0_18px_50px_rgba(0,0,0,0.24)] transition duration-200 hover:-translate-y-1 hover:border-[#69bd7d]"
            >
              <div className="relative h-44 overflow-hidden border-b border-[#26352b] bg-[linear-gradient(135deg,#111b14_0%,#1d3824_48%,#0c140f_100%)]">
                {event.image ? (
                  // The optional event image can be supplied through the event data.
                  <Image
                    src={event.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(150,255,173,0.22),transparent_18%),linear-gradient(125deg,transparent_34%,rgba(120,237,144,0.10)_34%,rgba(120,237,144,0.10)_36%,transparent_36%)]">
                    <div className="absolute left-6 top-6 h-16 w-16 rounded-full border border-[#86a991]/40" />
                    <div className="absolute bottom-5 right-7 h-10 w-28 border border-[#86a991]/30" />
                    <div className="absolute bottom-8 right-10 h-px w-16 bg-[#86a991]/50" />
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0a100c] to-transparent" />
                <span className={`absolute left-5 top-5 rounded-full border px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] ${ACCENT_STYLES[event.accent]}`}>
                    {event.status}
                  </span>
              </div>

              <div className="p-6 sm:p-7">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <span className="text-xs font-bold tracking-[0.16em] text-[#73a980]">
                    CPU-{String(EVENTS.indexOf(event) + 1).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="[font-family:var(--font-zen-dots)] max-w-[430px] text-xl leading-8 sm:text-[24px]">
                  {event.title}
                </h2>
                <p className="mt-3 max-w-[520px] text-sm leading-6 text-[#aab5ad]">
                  {event.description}
                </p>

                <div className="mt-7 grid gap-3 border-t border-[#26352b] pt-5 text-sm font-semibold text-[#c1cbc4] sm:grid-cols-3">
                  <div className="flex items-center gap-2">
                    <CalendarIcon />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ClockIcon />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <LocationIcon />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
