"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { DuotechLogo } from "./DuotechLogo";
import type { Locale, SiteContent } from "@/data/content";

interface NavbarProps {
  content: SiteContent["nav"];
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  activeSection: string;
}

const LOCALES: { code: Locale; label: string; name: string }[] = [
  { code: "pt", label: "PT", name: "Português" },
  { code: "en", label: "EN", name: "English" },
  { code: "es", label: "ES", name: "Español" },
];

export function Navbar({
  content,
  locale,
  onLocaleChange,
  activeSection,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { id: "inicio", label: content.home },
    { id: "sobre", label: content.about },
    { id: "servicos", label: content.services },
    { id: "portfolio", label: content.portfolio },
    { id: "contato", label: content.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-300 ${
        scrolled
          ? "border-cyan-400/20 bg-[#040d15]/92 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
          : "border-cyan-400/15 bg-[#05111b]/80 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand */}
        <a
          href="#inicio"
          aria-label="DUOTECH — Início"
          className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md"
        >
          <DuotechLogo />
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex h-full items-stretch gap-1 lg:gap-2"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative flex items-center px-4 lg:px-5 text-[14.5px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "nav-active-surface text-[#38d9f5]"
                    : "text-slate-200/90 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#contato"
            className="inline-flex h-[40px] items-center justify-center rounded-lg border border-cyan-400/55 bg-[#081c29]/70 px-5 text-[13.5px] font-medium text-cyan-50 shadow-[0_0_16px_rgba(6,182,212,0.12)] transition-all duration-200 hover:border-cyan-300 hover:bg-cyan-400/15 hover:shadow-[0_0_24px_rgba(34,211,238,0.28)]"
          >
            {content.cta}
          </a>

          {/* Language dropdown */}
          <div ref={langRef} className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-[13.5px] font-medium text-slate-200 transition-colors hover:text-cyan-300"
            >
              <span>{locale.toUpperCase()}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
                  langOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {langOpen && (
              <div
                role="listbox"
                aria-label="Selecionar idioma"
                className="absolute right-0 mt-2 w-36 overflow-hidden rounded-xl border border-cyan-400/25 bg-[#071723]/95 py-1 shadow-2xl backdrop-blur-xl"
              >
                {LOCALES.map((item) => {
                  const selected = item.code === locale;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        onLocaleChange(item.code);
                        setLangOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-sm transition-colors ${
                        selected
                          ? "bg-cyan-500/15 text-cyan-300 font-semibold"
                          : "text-slate-200 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span>{item.name}</span>
                      <span className="text-xs opacity-70">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-400/25 bg-[#081c29]/80 text-slate-100 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="border-t border-cyan-400/15 bg-[#05121d]/97 px-5 pb-6 pt-3 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-cyan-500/15 text-cyan-300 border-l-2 border-cyan-400"
                      : "text-slate-200 hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
            <a
              href="#contato"
              onClick={() => setMenuOpen(false)}
              className="flex-1 rounded-lg border border-cyan-400/60 bg-cyan-500/10 px-4 py-2.5 text-center text-sm font-medium text-cyan-100"
            >
              {content.cta}
            </a>

            <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#081c29] p-1">
              {LOCALES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onLocaleChange(item.code)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                    locale === item.code
                      ? "bg-cyan-500/25 text-cyan-300"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
