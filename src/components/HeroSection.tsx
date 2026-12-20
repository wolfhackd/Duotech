import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  CheckSquare,
  Cloud,
  Cpu,
  Handshake,
  Headphones,
  Hexagon,
  Percent,
  Sparkles,
  Star,
} from "lucide-react";
import type { SiteContent } from "@/data/content";

interface HeroSectionProps {
  content: SiteContent["hero"];
}

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-cyan-400/10"
    >
      {/* Subtle grid background fading gently toward center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 duotech-grid duotech-grid-fade opacity-90"
      />
      {/* Cyan ambient glow behind the 3D hologram */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-6%] top-[6%] h-[620px] w-[620px] rounded-full bg-cyan-500/12 blur-[120px]"
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-74px)] max-w-[1280px] flex-col justify-between px-5 pt-10 pb-8 sm:px-8 lg:px-10 lg:pt-12 lg:pb-10">
        {/* Main two-column hero grid */}
        <div className="grid flex-1 items-center gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Copy & CTAs */}
          <div className="flex flex-col items-start lg:col-span-6">
            {/* Top pill badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-500/35 bg-[#12212e]/75 px-4 py-1.5 text-[13px] font-medium text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              <span>{content.badge}</span>
            </div>

            {/* Brand Display Title */}
            <h1 className="font-display italic font-bold uppercase leading-[0.94] tracking-[0.015em] text-[clamp(3.1rem,5.7vw,5.25rem)] drop-shadow-[0_4px_24px_rgba(6,182,212,0.16)]">
              <span className="text-white">DUO</span>
              <span className="bg-gradient-to-r from-[#28ddff] via-[#13c2df] to-[#0891b2] bg-clip-text text-transparent">
                TECH
              </span>
            </h1>

            {/* Main Headline */}
            <p className="mt-5 max-w-[540px] text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.16] tracking-[-0.02em] text-white">
              {content.headlineLine1}
              <br />
              {content.headlineLine2}
            </p>

            {/* Cyan accent bar */}
            <div
              aria-hidden="true"
              className="my-5 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#22d3ee] to-[#0891b2] shadow-[0_0_14px_rgba(34,211,238,0.65)]"
            />

            {/* Subheadline */}
            <p className="max-w-[440px] text-[17px] leading-[1.55] text-slate-300/90 sm:text-[18.5px]">
              {content.subheadline}
            </p>

            {/* 3 Feature Chips */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {content.chips.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-500/35 bg-[#12202c]/75 px-3 py-1.5 text-[12.5px] font-medium text-slate-200/95 backdrop-blur-sm"
                >
                  <CheckSquare className="h-3.5 w-3.5 text-cyan-400" />
                  <span>{chip}</span>
                </span>
              ))}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#servicos"
                className="btn-cyan-glow group inline-flex h-[54px] items-center justify-center gap-2.5 rounded-full px-7 text-[15.5px] font-semibold text-white"
              >
                <span>{content.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contato"
                className="inline-flex h-[54px] items-center justify-center rounded-full border border-slate-400/35 bg-[#202d3a]/75 px-7 text-[15.5px] font-medium text-white backdrop-blur-sm transition-all duration-200 hover:border-cyan-300/55 hover:bg-[#192b3b]/90"
              >
                {content.secondaryCta}
              </a>
            </div>
          </div>

          {/* Right Column: Isometric 3D Artwork + Floating Glass Callout Pills */}
          <div className="relative mx-auto flex w-full max-w-[680px] items-center justify-center lg:col-span-6 lg:max-w-none lg:-mr-6">
            <div className="relative aspect-[4/3] w-full">
              {/* Seamless blended 3D illustration */}
              <div className="hero-art-mask relative h-full w-full">
                <Image
                  src="/images/hero-illustration.jpg"
                  alt="Ilustração isométrica DUOTECH representando hardware, sistemas web e cloud"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 54vw"
                  className="object-contain mix-blend-screen brightness-[1.08] contrast-[1.08] scale-[1.12]"
                />
              </div>

              {/* Callout 1: Top-left — Hardware Lab */}
              <div className="hero-callout animate-float-slow absolute left-[0%] top-[6%] z-10 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:flex lg:-left-[2%] lg:top-[6%]">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-400/12 text-cyan-300 ring-1 ring-cyan-400/30">
                  <Cpu className="h-4 w-4" />
                </span>
                <div className="leading-[1.2]">
                  <p className="text-[12.5px] font-semibold text-white">
                    {content.callouts.hardware.line1}
                  </p>
                  <p className="text-[11.5px] text-slate-300/90">
                    {content.callouts.hardware.line2}
                  </p>
                </div>
              </div>

              {/* Callout 2: Top-right — Sistemas Web & Cloud */}
              <div className="hero-callout animate-float-delayed absolute right-[0%] top-[4%] z-10 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:flex lg:right-[0%] lg:top-[4%]">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-400/12 text-cyan-300 ring-1 ring-cyan-400/30">
                  <Cloud className="h-4 w-4" />
                </span>
                <div className="leading-[1.2]">
                  <p className="text-[12.5px] font-semibold text-white">
                    {content.callouts.cloud.line1}
                  </p>
                  <p className="text-[11.5px] text-slate-300/90">
                    {content.callouts.cloud.line2}
                  </p>
                </div>
              </div>

              {/* Callout 3: Bottom-right — Suporte Especializado */}
              <div className="hero-callout animate-float-slow absolute bottom-[1%] right-[1%] z-10 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:flex lg:bottom-[1%] lg:right-[2%]">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-400/12 text-cyan-300 ring-1 ring-cyan-400/30">
                  <Headphones className="h-4 w-4" />
                </span>
                <div className="leading-[1.2]">
                  <p className="text-[12.5px] font-semibold text-white">
                    {content.callouts.support.line1}
                  </p>
                  <p className="text-[11.5px] text-slate-300/90">
                    {content.callouts.support.line2}
                  </p>
                </div>
              </div>
            </div>

            {/* Compact mobile pills shown below image on extra-small screens */}
            <div className="mt-2 grid grid-cols-3 gap-2 sm:hidden w-full">
              <div className="hero-callout flex flex-col items-center gap-1 rounded-xl p-2 text-center">
                <Cpu className="h-4 w-4 text-cyan-300" />
                <span className="text-[11px] font-medium text-white leading-tight">
                  {content.callouts.hardware.line1}
                </span>
              </div>
              <div className="hero-callout flex flex-col items-center gap-1 rounded-xl p-2 text-center">
                <Cloud className="h-4 w-4 text-cyan-300" />
                <span className="text-[11px] font-medium text-white leading-tight">
                  {content.callouts.cloud.line1}
                </span>
              </div>
              <div className="hero-callout flex flex-col items-center gap-1 rounded-xl p-2 text-center">
                <Headphones className="h-4 w-4 text-cyan-300" />
                <span className="text-[11px] font-medium text-white leading-tight">
                  {content.callouts.support.line1}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Trust Strip: Parceiros & Certificações + Rating */}
        <div className="mt-10 flex flex-col items-start gap-4 pt-2 sm:mt-8">
          <p className="text-[13px] font-medium text-slate-400">
            {content.partnersLabel}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            {/* Monochrome partner/cert icons */}
            <div className="flex items-center gap-6 text-slate-400/75">
              <Handshake className="h-7 w-7 transition-colors hover:text-cyan-300" strokeWidth={1.6} />
              <Award className="h-7 w-7 transition-colors hover:text-cyan-300" strokeWidth={1.6} />
              <Percent className="h-7 w-7 transition-colors hover:text-cyan-300" strokeWidth={1.8} />
              <Hexagon className="h-7 w-7 transition-colors hover:text-cyan-300" strokeWidth={1.7} />
            </div>

            {/* Vertical divider */}
            <div aria-hidden="true" className="hidden h-9 w-px bg-slate-600/50 sm:block" />

            {/* Star rating + Clients served */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 de 5 estrelas">
                {[0, 1, 2, 3, 4].map((index) => (
                  <Star key={index} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-[13px] font-medium text-slate-300/90">
                {content.clientsServed}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
