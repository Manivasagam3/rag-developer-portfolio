"use client";

import React, { useState } from "react";
import { Mail, Send } from "lucide-react";
import { PROFILE_META } from "@/lib/portfolioData";

interface ContactStatus {
  kind: "success" | "error";
  message: string;
}

export function ContactSection() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<ContactStatus | null>(null);

  async function submitMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof result.error === "string"
            ? result.error
            : "Your message couldn't be sent. Please try again."
        );
      }

      form.reset();
      setStatus({
        kind: "success",
        message: "Thanks for reaching out. Your message has been sent.",
      });
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : `Please email me directly at ${PROFILE_META.email}.`,
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-orange-700">
              Get in touch
            </p>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Let&apos;s talk about what you&apos;re building.
            </h2>
            <p className="max-w-md leading-relaxed text-slate-600">
              Have a role, project, or question in mind? Send me a message and
              I&apos;ll get back to you.
            </p>
            <a
              href={`mailto:${PROFILE_META.email}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-orange-800 transition hover:text-orange-600"
            >
              <Mail className="h-4 w-4" />
              {PROFILE_META.email}
            </a>
          </div>

          <form
            onSubmit={submitMessage}
            className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-slate-700">
                Your name
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={80}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  placeholder="Name"
                />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700">
                Email address
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  placeholder="you@example.com"
                />
              </label>
            </div>

            <label className="block space-y-2 text-sm font-medium text-slate-700">
              Message
              <textarea
                name="message"
                required
                minLength={10}
                maxLength={3000}
                rows={5}
                className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                placeholder="Tell me a little about what you have in mind..."
              />
            </label>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 disabled:cursor-wait disabled:opacity-60"
              >
                {sending ? "Sending..." : "Send message"}
                <Send className="h-4 w-4" />
              </button>
              {status && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm ${
                    status.kind === "success"
                      ? "text-teal-700"
                      : "text-red-700"
                  }`}
                >
                  {status.message}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
