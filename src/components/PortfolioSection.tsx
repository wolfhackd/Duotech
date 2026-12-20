"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Sparkles, X } from "lucide-react";
import type { ProjectItem, SiteContent } from "@/data/content";

interface PortfolioSectionProps {
  content: SiteContent["portfolio"];
}

export function PortfolioSection({ content }: PortfolioSectionProps) {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden border-b border-cyan-400/10 py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 duotech-grid opacity-30"
      />
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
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

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {content.items.map((project) => (
            <article
              key={project.id}
              className="tech-card flex flex-col justify-between overflow-hidden rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-[11.5px] font-semibold text-cyan-300">
                    {project.tag}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    {project.client}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-white">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                  {project.summary}
                </p>

                <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{project.metrics}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelected(project)}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200 w-fit"
              >
                <span>{content.viewCase}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Case detail modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#02080d]/80 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-cyan-400/35 bg-[#071825] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  {selected.tag} • {selected.client}
                </span>
                <h3
                  id="case-modal-title"
                  className="mt-1.5 text-2xl font-bold text-white"
                >
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={content.close}
                className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:border-cyan-400/40 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {selected.details}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{selected.metrics}</span>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {content.stackLabel}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-cyan-400/20 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex justify-end">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg border border-cyan-400/45 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-100 hover:bg-cyan-500/20"
              >
                {content.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
