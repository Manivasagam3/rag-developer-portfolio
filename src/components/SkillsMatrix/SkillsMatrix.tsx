import React from "react";
import { EDUCATION_LIST, SKILL_GROUPS } from "@/lib/portfolioData";
import { GraduationCap, Wrench } from "lucide-react";

export function SkillsMatrix() {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-orange-700">
            Capabilities & Academics
          </p>
          <h2 className="mt-1 text-3xl font-bold text-slate-900 sm:text-4xl">
            Technical Stack & Education
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, index) => (
            <div
              key={group.category}
              className="glass-card animate-fade-up rounded-2xl p-6"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="mb-4 flex items-center gap-2.5">
                <Wrench className="h-4 w-4 text-orange-700" />
                <h3 className="text-base font-semibold text-slate-900">
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {EDUCATION_LIST.map((edu, index) => (
            <div
              key={edu.degree}
              className="glass-card animate-fade-up flex items-start gap-4 rounded-2xl p-6"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-200 bg-teal-50 text-teal-700">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  {edu.degree}
                </h3>
                <p className="mt-0.5 text-sm text-slate-600">{edu.institution}</p>
                <p className="mt-1 font-mono text-xs text-orange-700">{edu.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
