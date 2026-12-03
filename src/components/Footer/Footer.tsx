import React from "react";
import { PROFILE_META } from "@/lib/portfolioData";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 text-xs text-slate-600">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p>
          © {new Date().getFullYear()} {PROFILE_META.name}. Built with Next.js, Tailwind CSS & Storybook.
        </p>
        <div className="flex items-center gap-5">
          <a href={PROFILE_META.links.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-orange-700">
            LinkedIn
          </a>
          <a href={PROFILE_META.links.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-orange-700">
            GitHub
          </a>
          <a href={`mailto:${PROFILE_META.email}`} className="transition-colors hover:text-orange-700">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
