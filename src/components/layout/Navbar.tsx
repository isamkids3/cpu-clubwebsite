"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { zenDots } from "./fonts";

const NAV_LINKS = [
  { href: "/announcements", label: "Announcements" },
  { href: "/events", label: "Events" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About Us" },
];

// TODO: change this if the club uses a sign-up form instead.
const JOIN_URL = "/#join";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className={`${zenDots.className} bg-[#171c1b] text-[#e9ffee]`}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-6 py-5 lg:px-10">
        <Link href="/" onClick={close} aria-label="CPU Club home">
          <Image src="/cpu-logo.png" alt="" width={56} height={56} loading="eager" />
        </Link>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="main-nav"
          className="rounded-md border border-[#e9ffee]/30 px-3 py-2 text-xs uppercase lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          id="main-nav"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} w-full flex-col items-start gap-5 pt-5 text-sm uppercase lg:flex lg:w-auto lg:flex-row lg:items-center lg:pt-0`}
        >
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} onClick={close} className="hover:text-[#00ff66]">
              {link.label}
            </Link>
          ))}
          <Link
            href={JOIN_URL}
            onClick={close}
            className="rounded-md bg-[#00ff66] px-6 py-4 text-black hover:bg-[#6bff9f]"
          >
            Join Us
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;