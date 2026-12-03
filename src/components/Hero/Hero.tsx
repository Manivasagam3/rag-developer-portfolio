import React from "react";
import { ArrowUpRight, Mail, MapPin, Phone, Layers } from "lucide-react";
import { PROFILE_META } from "@/lib/portfolioData";
import { TechBadge } from "../TechBadge/TechBadge";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-14 sm:pt-24 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8 animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-medium text-teal-800">
              <span className="status-dot-live h-2 w-2 rounded-full bg-teal-600" />
              Open to Software Developer & Fullstack Roles
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-orange-700">
                {PROFILE_META.role}
              </p>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
                <span className="sr-only">{PROFILE_META.name}</span>
                <span aria-hidden="true">
                  {Array.from(PROFILE_META.name).map((character, index) => (
                    <span
                      key={`${character}-${index}`}
                      className="name-reveal-char"
                      style={{ animationDelay: `${index * 55}ms` }}
                    >
                      {character === " " ? "\u00a0" : character}
                    </span>
                  ))}
                </span>
              </h1>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {PROFILE_META.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#portfolio-chat"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-600/20 transition hover:bg-orange-700"
              >
                Ask me about my work
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-orange-300 hover:text-slate-900"
              >
                <Layers className="h-4 w-4 text-orange-700" />
                View projects
              </a>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-orange-700" />
                {PROFILE_META.location}
              </span>
              <a
                href={`mailto:${PROFILE_META.email}`}
                className="inline-flex items-center gap-1.5 hover:text-slate-900"
              >
                <Mail className="h-3.5 w-3.5 text-orange-700" />
                {PROFILE_META.email}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-orange-700" />
                {PROFILE_META.phone}
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 animate-float-slow">
            <div className="glass-card rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <span className="font-mono text-xs text-orange-700">DEVELOPER_SNAPSHOT</span>
                <span className="rounded bg-teal-50 px-2 py-0.5 font-mono text-[11px] text-teal-700">
                  1.5+ YRS EXP
                </span>
              </div>
              <div className="space-y-3 text-sm text-slate-600">
                <div className="flex justify-between">
                  <span className="text-slate-500">Frontend</span>
                  <span className="font-medium text-slate-900">React, Next.js, TS</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Backend & BFF</span>
                  <span className="font-medium text-slate-900">Node, Express, GraphQL</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">State & Realtime</span>
                  <span className="font-medium text-slate-900">Zustand, Redis, WS</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">UI System</span>
                  <span className="font-medium text-slate-900">Storybook, Tailwind</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <TechBadge label="Streaming SSR" tone="accent" />
                <TechBadge label="Optimistic Concurrency" tone="teal" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
