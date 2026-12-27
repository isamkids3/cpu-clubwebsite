import { Play, Zen_Dots } from "next/font/google";

const zenDots = Zen_Dots({ weight: "400", subsets: ["latin"] });
const play = Play({ weight: ["400", "700"], subsets: ["latin"] });

// Edit your questions here. Replace anything in [square brackets].
const faqs = [
  {
    category: "Membership",
    items: [
      ["Who can join CPU Club?", "All university students are welcome to join."],
      ["Do I need coding experience?", "No. We will be holding several workshops for beginners."],
      ["How much is the membership fee?", "The membership fee is RM5."],
      ["How do I join?", "Click “Join Us” "],
    ],
  },
  {
    category: "Events",
    items: [
      ["What events do we run?", "We run events related to computer science and coding, including beginner-friendly workshops and other tech activities."],
      ["How do I register for an event?", "We will provide a registration form before the event on our social media channels."],
    ],
  },
  {
    category: "Projects",
    items: [
      ["What projects can I join?", "Projects will be announced soon."],
      ["Can I suggest a project?", "You can contact our committee members through the contact page."],
    ],
  },
];

export default function FaqPage() {
  return (
    <div className={`${play.className} mx-auto max-w-3xl px-4 py-16 text-neutral-800 dark:text-neutral-100`}>
      <h1 className={`${zenDots.className} text-3xl sm:text-4xl`}>Frequently asked questions</h1>
      <p className="mt-4">Answers about joining CPU Club, our events and our projects.</p>

      {faqs.map(({ category, items }) => (
        <section key={category} className="mt-12">
          <h2 className={`${zenDots.className} mb-4 text-xl`}>{category}</h2>
          {items.map(([question, answer]) => (
            <details key={question} className="group border-b border-neutral-300 dark:border-neutral-700">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold [&::-webkit-details-marker]:hidden">
                {question}
                <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-[#00ff66] text-black">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="pb-4">{answer}</p>
            </details>
          ))}
        </section>
      ))}
    </div>
  );
}