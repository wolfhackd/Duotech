import React from "react";
import { CheckCircle2, Code2, Cpu } from "lucide-react";
import type { SiteContent } from "@/data/content";

interface AboutSectionProps {
  content: SiteContent["about"];
}

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden border-b border-cyan-400/10 py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 duotech-grid opacity-35"
      />
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-cyan-300">
            {content.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {content.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300/90 sm:text-lg">
            {content.description}
          </p>
        </div>

        {/* Two complementary pillars */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {content.pillars.map((pillar, index) => {
            const Icon = index === 0 ? Code2 : Cpu;
            return (
              <div
                key={pillar.title}
                className="tech-card rounded-2xl p-7 sm:p-8"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/12 text-cyan-300 ring-1 ring-cyan-400/30">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-white">{pillar.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-300/90">
                  {pillar.description}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Stats strip */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {content.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-cyan-400/15 bg-[#071622]/75 px-5 py-6 text-center backdrop-blur-sm"
            >
              <p className="font-display italic text-3xl font-bold bg-gradient-to-r from-[#22d3ee] to-[#0ea5b7] bg-clip-text text-transparent sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs font-medium text-slate-300/85 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
