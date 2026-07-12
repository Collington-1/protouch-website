"use client";

import { Mail, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import SocialIcon from "@/components/SocialIcon";
import { SITE } from "@/lib/site";

export default function ReachOut() {
  return (
    <section className="relative py-16 md:py-20">
      <Reveal className="mx-auto max-w-2xl px-6 text-center md:px-10">
        <h2 className="text-2xl font-semibold tracking-tight text-brand-navy sm:text-3xl">
          Reach out to us
        </h2>

        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8">
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-2 text-base font-semibold text-brand-purple-dark transition-colors hover:text-brand-purple"
          >
            <Phone className="h-4 w-4" />
            {SITE.phone}
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex items-center gap-2 text-base font-semibold text-brand-purple-dark transition-colors hover:text-brand-purple"
          >
            <Mail className="h-4 w-4" />
            {SITE.email}
          </a>
        </div>

        <div className="mt-8 flex justify-center gap-3">
          {Object.entries(SITE.socials).map(([key, href]) => (
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={key}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-navy/10 text-brand-slate transition-colors duration-300 hover:border-brand-purple hover:text-brand-purple"
            >
              <SocialIcon name={key} className="h-4 w-4" />
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
