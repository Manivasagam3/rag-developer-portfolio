import React from "react";
import { Cpu, Layers } from "lucide-react";
import { PROJECT_LIST } from "@/lib/portfolioData";
import { TechBadge } from "../TechBadge/TechBadge";

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-orange-700">
            Selected work
          </p>
          <h2 className="mt-1 text-3xl font-bold text-slate-900 sm:text-4xl">
            Engineering Projects
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECT_LIST.map((project, index) => (
            <article
              key={project.id}
              className="glass-card animate-fade-up flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-orange-700">
                    {index === 0 ? <Cpu className="h-5 w-5" /> : <Layers className="h-5 w-5" />}
                  </span>
                  <span className="font-mono text-xs text-slate-500">0{index + 1}</span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {project.name}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-orange-800">
                  {project.tagline}
                </p>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600">
                  {project.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200 pt-4">
                {project.stack.map((tech) => (
                  <TechBadge
                    key={tech}
                    label={tech}
                    tone={index === 1 && ["Redis", "WebSockets", "Zustand"].includes(tech) ? "teal" : "default"}
                  />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
