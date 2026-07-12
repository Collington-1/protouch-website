"use client";

import { Calendar } from "lucide-react";
import Reveal from "@/components/Reveal";
import { SITE, whatsappLink } from "@/lib/site";

export default function CalEmbed() {
  return (
    <section className="relative pb-16 md:pb-20">
      <div className="mx-auto max-w-4xl px-6 md:px-10">
        <Reveal
          y={28}
          className="overflow-hidden rounded-3xl border border-brand-navy/8 bg-white shadow-xl shadow-brand-purple/5"
        >
          {SITE.calLink ? (
            <iframe
              title="Book a call with ProTouch Website Services"
              src={`https://cal.com/${SITE.calLink}?embed=true`}
              className="h-[720px] w-full border-0"
              loading="lazy"
            />
          ) : (
            <div className="flex flex-col items-center gap-4 px-8 py-20 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-lavender text-brand-purple">
                <Calendar className="h-6 w-6" />
              </span>
              <p className="text-sm font-semibold text-brand-navy">
                Live calendar coming soon
              </p>
              <p className="max-w-sm text-sm text-brand-slate">
                We&apos;re finishing setup on our scheduling calendar. In the
                meantime, message us on WhatsApp or email and we&apos;ll find
                a time that works.
              </p>
              <a
                href={whatsappLink("Hi ProTouch, I'd like to book a discovery call.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-purple"
              >
                Message us on WhatsApp
              </a>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
