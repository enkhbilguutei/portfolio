"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/** Splits a string into per-character spans with clip wrappers for GSAP reveal */
function SplitChars({ text, className }: { text: string; className?: string }) {
  return (
    <span aria-label={text} className={className}>
      {text.split("").map((char, i) => (
        <span key={i} className="char-wrap">
          <span className="char-inner">
            {char === " " ? " " : char}
          </span>
        </span>
      ))}
    </span>
  );
}

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      // Headline chars slide up from below their clip containers
      tl.from(".char-inner", {
        y: "110%",
        duration: 1.0,
        stagger: { amount: 0.5 },
      })
        // "Currently studying" line fades up
        .from("[data-hero-sub]", { y: 20, opacity: 0, duration: 0.8 }, "-=0.4")
        // 4 cards stagger in from below, preserving their CSS rotations
        .from("[data-hero-card]", {
          y: 80,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
        }, "-=0.5");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen dot-grid flex flex-col items-center overflow-hidden"
      style={{ backgroundColor: "rgb(254, 254, 254)" }}
    >
      {/* Centered headings */}
      <div className="flex flex-col items-center text-center pt-[150px] px-6">
        <h1
          className="text-[#141414] leading-[1.2]"
          style={{
            fontSize: "clamp(2.5rem, 4.3vw, 66px)",
            fontWeight: 500,
            letterSpacing: "-0.04em",
          }}
        >
          <SplitChars text="Complex problems, clean solutions;" />
        </h1>
        <p
          className="font-serif-italic text-[#141414] leading-[1.2]"
          style={{
            fontSize: "clamp(2.5rem, 4.3vw, 66px)",
            fontWeight: 400,
          }}
        >
          <SplitChars text="Engineering until it ships." />
        </p>

        {/* Currently studying */}
        <div data-hero-sub className="mt-10 flex items-center gap-2 text-[16px] text-[#888]">
          <span>Currently studying</span>
          <span className="inline-flex items-center gap-1.5 text-[#141414] font-semibold">
            B.Sc. Computer Science
          </span>
        </div>
      </div>

      {/* Scattered cards — sized for ~950px+; scale the whole cluster down on
          narrower viewports so nothing clips off-screen, keeping the same
          composition instead of maintaining a separate mobile layout. */}
      <div
        className="relative flex items-end justify-center mt-16 w-full max-w-[960px] px-4 mx-auto h-[360px] shrink-0 overflow-hidden"
        style={{
          transform: "scale(min(1, calc((100vw - 32px) / 920)))",
          transformOrigin: "center bottom",
        }}
      >

        {/* Card 1: Yellow sticky note — cool stats */}
        <div
          data-hero-card
          className="absolute font-caveat"
          style={{
            left: "calc(50% - 420px)",
            bottom: 0,
            width: "210px",
            height: "380px",
            backgroundColor: "#f5dfa0",
            borderRadius: "12px",
            padding: "24px 20px",
            transform: "rotate(-7deg) translateY(30px)",
            boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
          }}
        >
          <p className="text-[#444] text-[15px] leading-tight mb-3">cool stats</p>
          <ol className="text-[#333] text-[13px] leading-relaxed list-none space-y-1">
            <li>1. Final year CS student</li>
            <li>2. 3+ projects shipped</li>
            <li>3. Full-stack developer</li>
            <li>4. Open source contributor</li>
            <li>5. Built for scale →</li>
          </ol>
        </div>

        {/* Card 2: Black card — GitHub */}
        <div
          data-hero-card
          className="absolute"
          style={{
            left: "calc(50% - 210px)",
            bottom: 0,
            width: "200px",
            height: "400px",
            backgroundColor: "#1a1a1a",
            borderRadius: "20px",
            padding: "28px 22px",
            transform: "rotate(4deg) translateY(20px)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <p
              className="text-white font-semibold"
              style={{ fontSize: "28px", lineHeight: 1.1 }}
            >
              Me
            </p>
            <p className="text-white/60 text-[13px] leading-relaxed mt-3">
              I write about software engineering and building things.
            </p>
          </div>
          <a
            href="https://github.com/bilguutei"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-white text-[14px] font-medium bg-[#333] rounded-full px-4 py-2 hover:bg-[#444] transition-colors self-start"
          >
            <GitHubIcon />
            GitHub ↗
          </a>
        </div>

        {/* Card 3: Photo placeholder */}
        <div
          data-hero-card
          className="absolute overflow-hidden"
          style={{
            left: "calc(50% - 10px)",
            bottom: 0,
            width: "190px",
            height: "340px",
            borderRadius: "16px",
            transform: "rotate(-2deg) translateY(10px)",
            boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
            backgroundColor: "#888",
          }}
        >
          <div
            className="w-full h-full"
            style={{
              background: "linear-gradient(160deg, #ccc 0%, #888 40%, #555 70%, #333 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span className="text-white/40 text-[11px] font-medium tracking-wide">photo</span>
          </div>
        </div>

        {/* Card 4: Dictionary card — full-stack engineer */}
        <div
          data-hero-card
          className="absolute"
          style={{
            left: "calc(50% + 185px)",
            bottom: 0,
            width: "215px",
            height: "370px",
            backgroundColor: "#f7f7f7",
            borderRadius: "16px",
            padding: "24px 18px",
            transform: "rotate(3deg) translateY(25px)",
            boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
            border: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <p className="text-[#141414] font-mono font-semibold text-[13px] leading-tight">
            full-stack engineer
          </p>
          <p className="text-[#888] font-mono text-[11px] mt-1 mb-2 pb-2 border-b border-[#ddd]">
            /fʊl stæk endʒɪˈnɪər/ <span className="italic">[noun]</span>
          </p>
          <ol className="text-[#555] text-[12px] leading-relaxed list-none space-y-1.5">
            <li>(1) System architecture</li>
            <li>(2) API design & dev</li>
            <li>(3) Database modelling</li>
            <li>(4) Ships to production</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
