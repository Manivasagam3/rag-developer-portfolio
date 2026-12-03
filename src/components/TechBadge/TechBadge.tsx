import React from "react";

interface TechBadgeProps {
  label: string;
  tone?: "default" | "accent" | "teal";
}

export function TechBadge({ label, tone = "default" }: TechBadgeProps) {
  const styles = {
    default:
      "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300",
    accent:
      "bg-orange-50 text-orange-800 border-orange-200 hover:border-orange-300",
    teal:
      "bg-teal-50 text-teal-700 border-teal-200 hover:border-teal-300",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wide transition-colors ${styles[tone]}`}
    >
      {label}
    </span>
  );
}
