"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Cloud,
  Code2,
  Cpu,
  Globe,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { ServiceItem, SiteContent } from "@/data/content";

interface ServicesSectionProps {
  content: SiteContent["services"];
}

type FilterKey = "all" | "digital" | "hardware" | "support";

const ICON_MAP: Record<ServiceItem["icon"], React.ElementType> = {
  globe: Globe,
  cpu: Cpu,
  cloud: Cloud,
  shield: ShieldCheck,
  wrench: Wrench,
  code: Code2,
};

export function ServicesSection({ content }: ServicesSectionProps) {
  const [filter, setFilter] = useState<FilterKey>("all");

  const filterKeys: { key: FilterKey; label: string }[] = [
    { key: "all", label: content.filters.all },
    { key: "digital", label: content.filters.digital },
    { key: "hardware", label: content.filters.hardware },
    { key: "support", label: content.filters.support },
  ];

  const visibleItems =
    filter === "all"
      ? content.items
      : content.items.filter((item) => item.category === filter);

  return (
    <section
      id="servicos"
      className="relative overflow-hidden border-b border-cyan-400/10 py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-10%] top-[20%] h-[420px] w-[420px] rounded-full bg-cyan-500/8 blur-[120px]"
      />
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-cyan-300">
              {content.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {content.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300/90">
              {content.description}
            </p>
          </div>

          {/* Interactive category filter */}
          <div
            role="tablist"
            aria-label="Filtrar serviços"
            className="flex flex-wrap gap-2 lg:shrink-0 lg:flex-nowrap"
          >
            {filterKeys.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition-all sm:text-[13.5px] ${
                    active
                      ? "bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-400/60 shadow-[0_0_16px_rgba(34,211,238,0.22)]"
                      : "bg-[#0a1a27]/80 text-slate-300 ring-1 ring-white/10 hover:text-white hover:ring-cyan-400/30"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((service) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <article
                key={service.id}
                className="tech-card group flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/12 text-cyan-300 ring-1 ring-cyan-400/30 transition-colors group-hover:bg-cyan-400/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90">
                    {service.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-cyan-400/15 bg-[#091c2b]/80 px-2.5 py-1 text-[11.5px] font-medium text-cyan-200/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href="#contato"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                >
                  <span>{content.learnMore}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
