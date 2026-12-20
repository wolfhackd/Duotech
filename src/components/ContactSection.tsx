"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import type { SiteContent } from "@/data/content";

interface ContactSectionProps {
  content: SiteContent["contact"];
}

export function ContactSection({ content }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(content.form.subjects[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const channelIcons = [Mail, Phone, MapPin];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(content.form.errorRequired);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <section id="contato" className="relative overflow-hidden py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[5%] bottom-[10%] h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Info */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-cyan-300">
              {content.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {content.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300/90">
              {content.description}
            </p>

            <div className="mt-8 space-y-4">
              {content.channels.map((channel, index) => {
                const Icon = channelIcons[index] ?? Mail;
                const inner = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-400/12 text-cyan-300 ring-1 ring-cyan-400/25">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {channel.title}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        {channel.value}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {channel.hint}
                      </p>
                    </div>
                  </>
                );

                if (channel.href) {
                  const isExternal = channel.href.startsWith("http");
                  return (
                    <a
                      key={channel.title}
                      href={channel.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="flex items-start gap-4 rounded-xl border border-cyan-400/15 bg-[#071723]/75 p-4 transition-colors hover:border-cyan-400/45 hover:bg-[#091e2e]/85"
                    >
                      {inner}
                    </a>
                  );
                }

                return (
                  <div
                    key={channel.title}
                    className="flex items-start gap-4 rounded-xl border border-cyan-400/15 bg-[#071723]/75 p-4"
                  >
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="tech-card rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-400/40">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-white">
                    {content.form.successTitle}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-slate-300">
                    {content.form.successBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="mt-7 rounded-full border border-cyan-400/50 bg-cyan-500/10 px-6 py-2.5 text-sm font-semibold text-cyan-200 hover:bg-cyan-500/20"
                  >
                    {content.form.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="dt-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        {content.form.name}
                      </label>
                      <input
                        id="dt-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={content.form.namePlaceholder}
                        className="w-full rounded-xl border border-slate-500/35 bg-[#05121d]/85 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="dt-email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        {content.form.email}
                      </label>
                      <input
                        id="dt-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={content.form.emailPlaceholder}
                        className="w-full rounded-xl border border-slate-500/35 bg-[#05121d]/85 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="dt-subject"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                    >
                      {content.form.subject}
                    </label>
                    <select
                      id="dt-subject"
                      value={
                        content.form.subjects.includes(subject)
                          ? subject
                          : content.form.subjects[0]
                      }
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-xl border border-slate-500/35 bg-[#05121d]/95 px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                    >
                      {content.form.subjects.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#05121d]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="dt-message"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                    >
                      {content.form.message}
                    </label>
                    <textarea
                      id="dt-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={content.form.messagePlaceholder}
                      className="w-full resize-none rounded-xl border border-slate-500/35 bg-[#05121d]/85 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-200"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn-cyan-glow inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-full px-8 text-[15px] font-semibold text-white sm:w-auto"
                  >
                    <span>{content.form.submit}</span>
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
