"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: "devflow",
    year: "2024",
    tags: ["Developer Tooling", "Open Source"],
    title: "DevFlow",
    description:
      "A GitHub-native code review assistant that surfaces the highest-priority review threads, reducing PR cycle time by 60% for distributed engineering teams.",
    impact: "↓ 60% PR cycle time",
    tech: ["TypeScript", "React", "GitHub API", "Node.js"],
    link: "#",
    linkLabel: "View on GitHub →",
    accent: "#1a1aff",
    bg: "#0a0a0a",
  },
  {
    id: "pulseboard",
    year: "2024",
    tags: ["B2B SaaS", "Real-time"],
    title: "Pulseboard",
    description:
      "Real-time analytics platform built on PostgreSQL. Processes 500k+ events per day with sub-100ms query latency and a self-serve dashboard builder.",
    impact: "↑ 500k+ events/day at <100ms latency",
    tech: ["Next.js", "PostgreSQL", "Go", "Redis"],
    link: "#",
    linkLabel: "Live demo →",
    accent: "#00c896",
    bg: "#080f12",
  },
  {
    id: "nomad",
    year: "2023",
    tags: ["Mobile App", "Full-stack"],
    title: "Nomad",
    description:
      "Cross-platform productivity app with offline-first sync and AI-powered search. Built for Mongolian students managing coursework across devices.",
    impact: "↑ 2k+ active users — 0 paid acquisition",
    tech: ["React Native", "Supabase", "Expo", "TypeScript"],
    link: "#",
    linkLabel: "App Store →",
    accent: "#a855f7",
    bg: "#0d0814",
  },
  {
    id: "infra-cli",
    year: "2023",
    tags: ["DevOps", "CLI Tool"],
    title: "Infra CLI",
    description:
      "A zero-config deployment CLI that wraps Docker + a lightweight orchestrator. One command to spin up a production-ready environment with logs and health checks.",
    impact: "↓ 40+ min/deploy → under 3 minutes",
    tech: ["Go", "Docker", "bash", "PostgreSQL"],
    link: "#",
    linkLabel: "View on GitHub →",
    accent: "#f59e0b",
    bg: "#0f0b00",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[0];
  index: number;
}) {
  return (
    <div
      data-project-card
      className="rounded-3xl overflow-hidden flex flex-col md:flex-row transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl"
      style={{ backgroundColor: project.bg, transitionDelay: `${index * 60}ms` }}
    >
      {/* Left: project info */}
      <div className="flex-1 p-8 md:p-10 flex flex-col justify-between min-h-[280px]">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-white/30 text-xs font-medium">{project.year}</span>
            {project.tags.map((tag) => (
              <span key={tag} className="text-white/30 text-xs">
                • {tag}
              </span>
            ))}
          </div>

          <h3 className="text-white text-3xl font-bold tracking-tight mb-3">
            {project.title}
          </h3>
          <p className="text-white/50 text-sm leading-relaxed max-w-sm">
            {project.description}
          </p>
        </div>

        <div className="mt-6 space-y-2">
          <div
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full"
            style={{ backgroundColor: `${project.accent}20`, color: project.accent }}
          >
            {project.impact}
          </div>

          <div className="flex flex-wrap gap-1.5 mt-3">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-0.5 rounded-md font-mono"
                style={{
                  backgroundColor: "rgba(255,255,255,0.07)",
                  color: "rgba(255,255,255,0.5)",
                }}
              >
                {t}
              </span>
            ))}
          </div>

          <a
            href={project.link}
            className="inline-flex items-center gap-1 text-sm font-medium mt-4 transition-opacity hover:opacity-70"
            style={{ color: project.accent }}
          >
            ↗ {project.linkLabel}
          </a>
        </div>
      </div>

      {/* Right: visual accent panel */}
      <div
        className="md:w-80 lg:w-96 flex-shrink-0 min-h-[200px] md:min-h-0 flex items-center justify-center relative overflow-hidden"
        style={{ backgroundColor: project.accent }}
      >
        <div className="p-8 font-mono text-xs text-black/30 leading-relaxed select-none w-full">
          <div className="bg-black/10 rounded-xl p-4 space-y-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-black/20" />
              <div className="w-2 h-2 rounded-full bg-black/20" />
              <div className="w-2 h-2 rounded-full bg-black/20" />
            </div>
            <div className="h-2 bg-black/15 rounded w-3/4" />
            <div className="h-2 bg-black/10 rounded w-1/2" />
            <div className="h-2 bg-black/15 rounded w-5/6" />
            <div className="h-2 bg-black/10 rounded w-2/3" />
            <div className="h-2 bg-black/15 rounded w-3/4 mt-2" />
            <div className="h-2 bg-black/10 rounded w-4/5" />
            <div className="h-2 bg-black/15 rounded w-1/2" />
          </div>
          <div className="mt-3 text-center text-[10px] text-black/40 font-medium">
            {project.title}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-projects-title]", {
        scrollTrigger: { trigger: "[data-projects-title]", start: "top 88%", once: true },
        y: 40, opacity: 0, duration: 0.9, ease: "expo.out",
      });

      ScrollTrigger.batch("[data-project-card]", {
        start: "top 88%",
        onEnter: (els) =>
          gsap.from(els, {
            y: 60, opacity: 0, duration: 0.9, stagger: 0.1, ease: "expo.out",
          }),
        once: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div data-projects-title className="mb-14">
          <h2 className="text-5xl font-bold text-black tracking-tight">
            Selected work.
          </h2>
          <p className="text-black/40 mt-2 text-base">
            Things I built that shipped and stuck around.
          </p>
        </div>

        <div className="space-y-4">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
