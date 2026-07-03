"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const NAV_LINKS = [
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#footer" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".nav-el", {
        y: -14,
        opacity: 0,
        duration: 0.8,
        stagger: 0.06,
        ease: "expo.out",
        delay: 1.6,
      });
    }, navRef);
    return () => ctx.revert();
  }, []);

  // Close the mobile menu on resize past the breakpoint so it can't get stuck open
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 640) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header ref={navRef} className="fixed top-0 left-0 right-0 z-50">
      <nav
        className="w-full px-6 sm:px-10 lg:px-16 flex items-center justify-between bg-[rgb(254,254,254)]/80 backdrop-blur-md"
        style={{ height: "91px" }}
      >
        <a
          href="#hero"
          className="nav-el text-[24px] font-semibold text-[#141414] hover:opacity-60 transition-opacity"
        >
          bilguutei.
        </a>

        <div className="hidden sm:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-el text-[16px] font-medium text-[#141414] hover:text-[#141414]/50 transition-colors px-3 py-2"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://linkedin.com/in/bilguutei-enkhbold"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-el hidden sm:inline-flex items-center text-[16px] font-medium text-white bg-[#141414] hover:bg-[#141414]/80 transition-colors px-6 rounded-full"
            style={{ height: "51px" }}
          >
            Resume
          </a>

          {/* Mobile menu toggle — nav links have no other path to reach on small screens */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="nav-el sm:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#141414] hover:bg-black/5 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              {menuOpen ? (
                <path
                  d="M4 4l12 12M16 4L4 16"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              ) : (
                <>
                  <path d="M2.5 5.5h15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M2.5 10h15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M2.5 14.5h15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      <div
        className={`sm:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out bg-[rgb(254,254,254)]/95 backdrop-blur-md border-b border-black/6 ${
          menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-6 py-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-[17px] font-medium text-[#141414] py-3 border-b border-black/6 last:border-b-0"
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://linkedin.com/in/bilguutei-enkhbold"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="text-[17px] font-medium text-[#141414] py-3"
          >
            Resume ↗
          </a>
        </div>
      </div>
    </header>
  );
}
