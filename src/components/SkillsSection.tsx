"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ICONS } from "@/lib/brand-icons";

const {
  siTypescript, siReact, siNextdotjs, siNodedotjs, siGo, siPostgresql,
  siPython, siDocker, siKubernetes, siRedis, siGit, siTailwindcss,
  siPrisma, siMongodb, siGraphql, siLinux, siSupabase, siTrpc,
} = ICONS;

gsap.registerPlugin(ScrollTrigger);

type SI = { path: string; hex: string; title: string };

const CORE: { si: SI; label: string }[] = [
  { si: siTypescript, label: "TypeScript" },
  { si: siReact,      label: "React" },
  { si: siNextdotjs,  label: "Next.js" },
  { si: siNodedotjs,  label: "Node.js" },
  { si: siGo,         label: "Go" },
  { si: siPostgresql, label: "PostgreSQL" },
  { si: siPython,     label: "Python" },
];

const FAMILIAR: { si: SI; label: string }[] = [
  { si: siDocker,      label: "Docker" },
  { si: siKubernetes,  label: "Kubernetes" },
  { si: siRedis,       label: "Redis" },
  { si: siMongodb,     label: "MongoDB" },
  { si: siGraphql,     label: "GraphQL" },
  { si: siPrisma,      label: "Prisma" },
  { si: siSupabase,    label: "Supabase" },
  { si: siTailwindcss, label: "Tailwind" },
  { si: siTrpc,        label: "tRPC" },
  { si: siLinux,       label: "Linux" },
  { si: siGit,         label: "Git" },
];

function SkillCard({ si, label }: { si: SI; label: string }) {
  return (
    <div
      data-skill-card
      className="skill-card group flex flex-col items-center gap-2.5 bg-white border border-black/6 rounded-2xl p-4 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,0,0,0.06)] transition-all duration-200 cursor-default"
    >
      <div className="skill-icon-wrap">
        <svg viewBox="0 0 24 24" width={26} height={26} fill={`#${si.hex}`}>
          <path d={si.path} />
        </svg>
      </div>
      <span className="text-[11px] font-medium text-black/45 group-hover:text-black/70 transition-colors text-center leading-tight">
        {label}
      </span>
    </div>
  );
}

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-skills-title]", {
        scrollTrigger: { trigger: "[data-skills-title]", start: "top 88%", once: true },
        y: 40, opacity: 0, duration: 0.9, ease: "expo.out",
      });

      ScrollTrigger.batch("[data-skill-card]", {
        start: "top 92%",
        onEnter: (els) =>
          gsap.from(els, {
            y: 32, opacity: 0, duration: 0.65, stagger: 0.04, ease: "expo.out",
          }),
        once: true,
      });

      gsap.from("[data-skills-callout]", {
        scrollTrigger: { trigger: "[data-skills-callout]", start: "top 88%", once: true },
        y: 30, opacity: 0, duration: 0.8, ease: "expo.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="py-24 px-6 bg-[#f9f9f9]">
      <div className="max-w-5xl mx-auto">

        <div data-skills-title className="mb-14">
          <h2 className="text-5xl font-bold text-black tracking-tight">Stack.</h2>
          <p className="text-black/40 mt-2 text-base">
            What I reach for when building production systems.
          </p>
        </div>

        {/* Core */}
        <div className="mb-8">
          <p className="text-[11px] font-semibold text-black/30 uppercase tracking-widest mb-4">
            Core — daily drivers
          </p>
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-3">
            {CORE.map((t) => <SkillCard key={t.label} si={t.si} label={t.label} />)}
          </div>
        </div>

        {/* Familiar */}
        <div className="mb-8">
          <p className="text-[11px] font-semibold text-black/30 uppercase tracking-widest mb-4">
            Familiar — comfortable to contribute
          </p>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-11 gap-3">
            {FAMILIAR.map((t) => <SkillCard key={t.label} si={t.si} label={t.label} />)}
          </div>
        </div>

        {/* Callout row */}
        <div
          data-skills-callout
          className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3"
        >
          {[
            { title: "System Design",    desc: "REST, event-driven, distributed" },
            { title: "Code Review",      desc: "Thorough & constructive feedback" },
            { title: "Documentation",    desc: "RFCs, ADRs, clear runbooks" },
            { title: "Problem Solving",  desc: "Algorithms & data structures" },
          ].map((s) => (
            <div
              data-skill-card
              key={s.title}
              className="bg-white border border-black/6 rounded-2xl p-5 hover:border-black/20 transition-colors cursor-default"
            >
              <div className="text-sm font-semibold text-black">{s.title}</div>
              <div className="text-xs text-black/40 mt-1">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
