"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-about-left]", {
        scrollTrigger: { trigger: "[data-about-left]", start: "top 85%", once: true },
        x: -40, opacity: 0, duration: 1.0, ease: "expo.out",
      });

      gsap.from("[data-about-right]", {
        scrollTrigger: { trigger: "[data-about-right]", start: "top 85%", once: true },
        x: 40, opacity: 0, duration: 1.0, ease: "expo.out", delay: 0.1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">

        {/* About */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Visual left */}
          <div data-about-left className="relative">
            <div className="bg-[#0a0a0a] rounded-3xl p-8 aspect-square flex flex-col justify-between">
              <div className="font-mono text-xs text-white/30 space-y-1.5">
                <div>$ git log --oneline | head -5</div>
                <div className="text-white/50">a3f9c12 fix: memory leak in event loop</div>
                <div className="text-white/50">8d21bb4 feat: add semantic search index</div>
                <div className="text-white/50">c10e987 refactor: extract auth middleware</div>
                <div className="text-white/50">4f7aac3 test: add e2e for checkout flow</div>
                <div className="text-white/50">91bcd88 chore: bump deps, update lockfile</div>
              </div>

              <div className="mt-8 space-y-3">
                <div className="h-2 bg-white/10 rounded w-4/5" />
                <div className="h-2 bg-white/6 rounded w-3/5" />
                <div className="h-2 bg-white/10 rounded w-full" />
              </div>

              <div className="mt-auto pt-6 flex items-center justify-between">
                <div className="text-white/30 text-xs font-mono">CS student · builder</div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="text-emerald-400 text-xs font-medium">open to work</span>
                </div>
              </div>
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-4 -right-4 bg-white border border-black/8 rounded-2xl shadow-lg px-4 py-3 text-sm">
              <div className="text-black font-semibold">Ulaanbaatar, Mongolia</div>
              <div className="text-black/40 text-xs">UTC+8 · responds same day</div>
            </div>
          </div>

          {/* Text right */}
          <div data-about-right>
            <h2 className="text-5xl font-bold text-black tracking-tight mb-6">About.</h2>
            <p className="text-black/50 text-base leading-relaxed mb-4">
              Final year B.Sc. Computer Science student from Ulaanbaatar, Mongolia.
              I build across the full stack — React frontends people actually enjoy,
              Node/Go backends that don&apos;t require babysitting, and data layers
              that handle real load.
            </p>
            <p className="text-black font-semibold text-base leading-relaxed">
              I write code that future-me won&apos;t hate. I thrive when the problem
              isn&apos;t fully defined yet — and I leave codebases better than I found them.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "B.Sc. Computer Science",
                "Open Source contributor",
                "Available for internship",
              ].map((badge) => (
                <span
                  key={badge}
                  className="text-xs px-3 py-1.5 rounded-full border border-black/12 text-black/60"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
