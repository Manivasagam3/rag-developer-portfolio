import React from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCE_LIST } from "@/lib/portfolioData";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-orange-700">
              Career Timeline
            </p>
            <h2 className="mt-1 text-3xl font-bold text-slate-900 sm:text-4xl">
              Professional Experience
            </h2>
          </div>
          <p className="text-sm text-slate-600">
            Production UI, multi-brand booking flows & Storybook libraries
          </p>
        </div>

        <div className="space-y-6">
          {EXPERIENCE_LIST.map((exp, index) => (
            <article
              key={exp.id}
              className="glass-card animate-fade-up rounded-2xl p-6 sm:p-7"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    {exp.role}{" "}
                    <span className="text-orange-700">@ {exp.company}</span>
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-teal-600" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-orange-700" />
                      {exp.location}
                    </span>
                  </div>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-700">
                  <Briefcase className="h-3.5 w-3.5 text-orange-700" />
                  {exp.company}
                </span>
              </div>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600">
                {exp.highlights.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-600" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
