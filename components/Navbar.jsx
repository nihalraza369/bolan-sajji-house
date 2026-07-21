"use client";

import { useEffect, useState } from "react";
import { FiMenu, FiX, FiPhoneCall } from "react-icons/fi";
import { restaurant } from "@/lib/data";

const links = [
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-coal/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.6)]" : "bg-coal/40 backdrop-blur-sm"
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 h-20">
        <a href="#top" className="flex items-baseline gap-2 group">
          <span className="font-display text-2xl sm:text-3xl tracking-wide text-bone">
            BOLAN
          </span>
          <span className="font-display text-2xl sm:text-3xl tracking-wide text-ember-bright group-hover:animate-flicker">
            SAJJI
          </span>
          <span className="hidden sm:inline font-body text-xs tracking-[0.3em] text-smoke uppercase ml-1">
            House
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-body text-sm tracking-wide uppercase text-bone/80">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="relative hover:text-ember-bright transition-colors after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-ember-bright after:transition-all after:duration-300 hover:after:w-full">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`tel:${restaurant.phoneTel}`}
          className="hidden md:inline-flex items-center gap-2 bg-ember hover:bg-ember-bright transition-all duration-300 text-bone font-body font-semibold text-sm px-5 py-2.5 rounded-sm tracking-wide shadow-[0_2px_12px_rgba(200,31,31,0.3)] hover:shadow-[0_4px_20px_rgba(255,90,54,0.3)]"
        >
          <FiPhoneCall /> Order Now
        </a>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="md:hidden text-bone text-2xl"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-coal-2/95 backdrop-blur-md border-t border-coal-3 px-5 pb-6 pt-2 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
          <ul className="flex flex-col gap-4 font-body text-base uppercase tracking-wide text-bone/90">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`tel:${restaurant.phoneTel}`}
            className="mt-5 inline-flex items-center gap-2 bg-ember hover:bg-ember-bright transition-all text-bone font-semibold px-5 py-2.5 rounded-sm w-full justify-center shadow-[0_2px_12px_rgba(200,31,31,0.3)]"
          >
            <FiPhoneCall /> Order Now
          </a>
        </div>
      )}
    </header>
  );
}
