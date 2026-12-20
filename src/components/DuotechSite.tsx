"use client";

import React, { useEffect, useState } from "react";
import { CONTENT, type Locale } from "@/data/content";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { ServicesSection } from "./ServicesSection";
import { PortfolioSection } from "./PortfolioSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";

const SECTION_IDS = ["inicio", "sobre", "servicos", "portfolio", "contato"];

export function DuotechSite() {
  const [locale, setLocale] = useState<Locale>("pt");
  const [activeSection, setActiveSection] = useState<string>("inicio");

  const content = CONTENT[locale];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        content={content.nav}
        locale={locale}
        onLocaleChange={setLocale}
        activeSection={activeSection}
      />
      <main className="flex-1">
        <HeroSection content={content.hero} />
        <AboutSection content={content.about} />
        <ServicesSection content={content.services} />
        <PortfolioSection content={content.portfolio} />
        <ContactSection content={content.contact} />
      </main>
      <Footer nav={content.nav} footer={content.footer} />
    </div>
  );
}
