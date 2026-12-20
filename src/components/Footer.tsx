import React from "react";
import { DuotechLogo } from "./DuotechLogo";
import type { SiteContent } from "@/data/content";

interface FooterProps {
  nav: SiteContent["nav"];
  footer: SiteContent["footer"];
}

export function Footer({ nav, footer }: FooterProps) {
  return (
    <footer className="border-t border-cyan-400/15 bg-[#030a11]/95">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <div>
          <DuotechLogo size="sm" />
          <p className="mt-2 text-xs text-slate-400">{footer.tagline}</p>
        </div>

        <nav className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-300">
          <a href="#inicio" className="hover:text-cyan-300 transition-colors">
            {nav.home}
          </a>
          <a href="#sobre" className="hover:text-cyan-300 transition-colors">
            {nav.about}
          </a>
          <a href="#servicos" className="hover:text-cyan-300 transition-colors">
            {nav.services}
          </a>
          <a href="#portfolio" className="hover:text-cyan-300 transition-colors">
            {nav.portfolio}
          </a>
          <a href="#contato" className="hover:text-cyan-300 transition-colors">
            {nav.contact}
          </a>
        </nav>

        <p className="text-xs text-slate-500">
          © 2026 DUOTECH. {footer.rights}
        </p>
      </div>
    </footer>
  );
}
