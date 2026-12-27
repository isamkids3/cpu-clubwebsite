import Image from "next/image";
import Link from "next/link";
import { play, zenDots } from "./fonts";

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { href: "/projects", label: "Projects" },
      { href: "/announcements", label: "Announcements" },
      { href: "/events", label: "Events" },
    ],
  },
  {
    title: "Club",
    links: [
      { href: "/about", label: "About us" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact us" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/faq", label: "FAQ" },
      { href: "/feedback", label: "Feedback" },
      { href: "/", label: "Home" },
    ],
  },
];

// TODO: replace with the club's real profile links.
const INSTAGRAM_URL = "https://www.instagram.com/";
const LINKEDIN_URL = "https://www.linkedin.com/";

export function Footer() {
  return (
    <footer className={`${play.className} bg-[#151d19] text-[#e9ffee]`}>
      <div className="mx-auto max-w-6xl px-6 py-8 lg:px-10">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" aria-label="CPU Club home" className="inline-block">
              <Image src="/cpu-logo.png" alt="" width={56} height={56} />
            </Link>
            <div className="mt-4 flex gap-3">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-[#00ff66]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-[#00ff66]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm1 7v8h2.5v-8H6Zm1.25-4a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9ZM10.5 10v8H13v-4.200c0-1.100.5-1.800 1.500-1.800s1.400.7 1.400 1.800V18h2.500v-4.800c0-2.200-1.200-3.400-3-3.400-1.200 0-2 .6-2.400 1.300V10h-2.500Z" />
                </svg>
              </a>
            </div>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className={`${zenDots.className} text-sm uppercase`}>{column.title}</h2>
              <ul className="mt-5 space-y-2 text-sm">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-[#00ff66]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className="mt-8 text-center text-sm">
          © {new Date().getFullYear()} HWUM CPU. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;