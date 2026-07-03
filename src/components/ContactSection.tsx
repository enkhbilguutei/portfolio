"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function LiveTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          timeZone: "Asia/Ulaanbaatar",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return <span className="tabular-nums">{time}</span>;
}

const FOOTER_LINKS = [
  { label: "LinkedIn",  href: "https://linkedin.com/in/bilguutei-enkhbold" },
  { label: "GitHub",    href: "https://github.com/bilguutei" },
  { label: "Resume",    href: "#" },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-footer-left]", {
        scrollTrigger: { trigger: "[data-footer-left]", start: "top 90%", once: true },
        y: 30, opacity: 0, duration: 0.9, ease: "expo.out",
      });

      gsap.from("[data-footer-right]", {
        scrollTrigger: { trigger: "[data-footer-right]", start: "top 90%", once: true },
        y: 30, opacity: 0, duration: 0.9, ease: "expo.out", delay: 0.1,
      });

      gsap.from("[data-wordmark]", {
        scrollTrigger: { trigger: "[data-wordmark]", start: "top 95%", once: true },
        y: 60, opacity: 0, duration: 1.2, ease: "expo.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="footer"
      className="dot-grid"
      style={{ backgroundColor: "rgb(254, 254, 254)" }}
    >
      {/* Upper footer */}
      <div className="w-full flex flex-col md:flex-row md:justify-between md:items-start gap-10 px-6 sm:px-10 md:px-16 pt-16 sm:pt-20 pb-10 sm:pb-[60px]">
        {/* Left: links + email */}
        <div data-footer-left className="flex flex-col gap-0">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[16px] font-medium text-[#141414] hover:text-[#141414]/50 transition-colors py-2"
            >
              {link.label} <span className="text-[13px]">↗</span>
            </a>
          ))}
          <a
            href="mailto:temuulem@ubcab.mn"
            className="text-[16px] font-medium text-[#141414] hover:text-[#141414]/50 transition-colors py-2"
          >
            temuulem@ubcab.mn
          </a>
        </div>

        {/* Right: signature + status */}
        <div data-footer-right className="flex flex-col items-start md:items-end gap-6">
          <p
            className="text-[#141414] select-none"
            style={{
              fontFamily: "var(--font-instrument-serif), Georgia, serif",
              fontStyle: "italic",
              fontSize: "clamp(28px, 3vw, 48px)",
              lineHeight: 1.2,
              letterSpacing: "-0.01em",
            }}
          >
            Bilguutei Enkhbold
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[16px] font-medium text-[#141414]">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" />
              Open to work
            </span>
            <span>Ulaanbaatar, Mongolia</span>
            <LiveTime />
          </div>
        </div>
      </div>

      {/* Large wordmark */}
      <div
        data-wordmark
        className="w-full overflow-hidden pl-6 sm:pl-10"
      >
        <p
          className="text-[#141414] font-bold leading-none select-none"
          style={{ fontSize: "clamp(80px, 15vw, 220px)", letterSpacing: "-0.04em" }}
        >
          bilguutei.
        </p>
      </div>
    </section>
  );
}
