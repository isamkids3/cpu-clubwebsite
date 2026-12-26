import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EVENTS } from "../events-data";

export function generateStaticParams() {
  return EVENTS.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = EVENTS.find((item) => item.slug === slug);
  return { title: event ? `${event.title} | CPU Club` : "Event | CPU Club" };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = EVENTS.find((item) => item.slug === slug);
  if (!event) notFound();

  const statusClass =
    event.status === "Upcoming"
      ? "border-[#b7ff42] bg-[#b7ff42] text-[#07100a]"
      : "border-[#9ef6bd] bg-[#9ef6bd] text-[#07100a]";

  return (
    <section className="relative isolate min-h-[calc(100vh-140px)] overflow-hidden bg-[#050806] px-5 py-12 text-[#f3f7f4] sm:px-8 lg:px-12 lg:py-16">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_84%_12%,rgba(75,255,132,0.18),transparent_24%),radial-gradient(circle_at_12%_82%,rgba(35,180,83,0.12),transparent_28%),linear-gradient(145deg,#050806_0%,#07100a_58%,#030504_100%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(rgba(170,255,194,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(170,255,194,0.8)_1px,transparent_1px)] [background-size:48px_48px]" />

      <div className="mx-auto max-w-[1180px]">
        <Link href="/events" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-[#75e894] transition hover:text-[#b7ff42]">
          <span aria-hidden="true">←</span>
          Back to events
        </Link>

        <article className="overflow-hidden rounded-[18px] border border-[#26352b] bg-[#0a100c]/95 shadow-[0_18px_50px_rgba(0,0,0,0.24)]">
          <div className="relative h-[280px] overflow-hidden border-b border-[#26352b] bg-[linear-gradient(135deg,#111b14_0%,#1d3824_48%,#0c140f_100%)] sm:h-[390px] lg:h-[480px]">
            {event.image ? (
              <Image src={event.image} alt={event.title} fill priority sizes="(min-width: 1180px) 1180px, 100vw" className="object-cover" />
            ) : (
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgba(150,255,173,0.30),transparent_18%),linear-gradient(125deg,transparent_44%,rgba(120,237,144,0.10)_44%,rgba(120,237,144,0.10)_46%,transparent_46%)]">
                <div className="absolute left-[12%] top-[18%] h-24 w-24 rounded-full border border-[#86a991]/40 sm:h-36 sm:w-36" />
                <div className="absolute bottom-[18%] right-[10%] h-16 w-44 border border-[#86a991]/30 sm:h-24 sm:w-72" />
                <div className="absolute bottom-[24%] right-[14%] h-px w-32 bg-[#86a991]/50 sm:w-52" />
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0a100c] to-transparent" />
            <span className={`absolute left-6 top-6 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] ${statusClass}`}>
              {event.status}
            </span>
          </div>

          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_280px] lg:p-10">
            <div>
              <p className="mb-3 text-xs font-bold tracking-[0.16em] text-[#73a980]">
                CPU-{String(EVENTS.indexOf(event) + 1).padStart(2, "0")}
              </p>
              <h1 className="[font-family:var(--font-zen-dots)] text-3xl leading-tight sm:text-5xl">
                {event.title}
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-[#b2beb5] sm:text-lg">
                {event.description}
              </p>
            </div>

            <aside className="h-fit rounded-[14px] border border-[#26352b] bg-[#0d1510] p-5">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#75e894]">
                Event details
              </p>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-[#748077]">Date</dt>
                  <dd className="mt-1 font-bold text-[#dce5df]">{event.date}</dd>
                </div>
                <div>
                  <dt className="text-[#748077]">Time</dt>
                  <dd className="mt-1 font-bold text-[#dce5df]">{event.time}</dd>
                </div>
                <div>
                  <dt className="text-[#748077]">Location</dt>
                  <dd className="mt-1 font-bold text-[#dce5df]">{event.location}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </article>
      </div>
    </section>
  );
}
