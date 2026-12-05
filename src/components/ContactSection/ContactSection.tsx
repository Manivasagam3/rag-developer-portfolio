import { Mail, MapPin, Phone } from "lucide-react";
import { PROFILE_META } from "@/lib/portfolioData";

export function ContactSection() {
  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-8">
          <div className="space-y-4 text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-orange-700">
              Get in touch
            </p>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Let&apos;s talk about what you&apos;re building.
            </h2>
            <p className="leading-relaxed text-slate-600">
              Have a role, project, or question in mind? Reach out directly
              using any of the contact details below.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href={`mailto:${PROFILE_META.email}`}
              className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-orange-300 hover:shadow-md"
            >
              <span className="rounded-xl bg-orange-50 p-3 text-orange-700">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-slate-500">
                  Email
                </span>
                <span className="mt-1 block break-all font-semibold text-slate-900">
                  {PROFILE_META.email}
                </span>
              </span>
            </a>

            <a
              href={`tel:${PROFILE_META.phone.replace(/[^\d+]/g, "")}`}
              className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-orange-300 hover:shadow-md"
            >
              <span className="rounded-xl bg-orange-50 p-3 text-orange-700">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-medium text-slate-500">
                  Phone
                </span>
                <span className="mt-1 block font-semibold text-slate-900">
                  {PROFILE_META.phone}
                </span>
              </span>
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2">
              <span className="rounded-xl bg-orange-50 p-3 text-orange-700">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-medium text-slate-500">
                  Location
                </span>
                <span className="mt-1 block font-semibold text-slate-900">
                  {PROFILE_META.location}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
