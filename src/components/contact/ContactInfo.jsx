"use client";

import { Mail, Phone, Clock, Calendar, MessageCircle } from "lucide-react";
import SocialIcon from "@/components/SocialIcon";
import { SITE, whatsappLink } from "@/lib/site";

export default function ContactInfo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-3xl border border-brand-navy/8 bg-white p-7 shadow-xl shadow-brand-purple/5">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-navy">
          Get in touch
        </h3>
        <div className="mt-5 space-y-4">
          <a
            href={`mailto:${SITE.email}`}
            className="group flex items-center gap-3 text-sm text-brand-slate transition-colors hover:text-brand-purple"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-lavender text-brand-purple transition-transform duration-300 group-hover:scale-110">
              <Mail className="h-4 w-4" />
            </span>
            {SITE.email}
          </a>
          <a
            href={SITE.phoneHref}
            className="group flex items-center gap-3 text-sm text-brand-slate transition-colors hover:text-brand-purple"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-lavender text-brand-purple transition-transform duration-300 group-hover:scale-110">
              <Phone className="h-4 w-4" />
            </span>
            {SITE.phone}
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 text-sm text-brand-slate transition-colors hover:text-brand-purple"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-lavender text-brand-purple transition-transform duration-300 group-hover:scale-110">
              <MessageCircle className="h-4 w-4" />
            </span>
            WhatsApp Chat
          </a>
        </div>

        <a
          href={SITE.bookingUrl}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-purple"
        >
          <Calendar className="h-4 w-4" />
          Book a Discovery Call
        </a>
      </div>

      <div className="rounded-3xl border border-brand-navy/8 bg-white p-7 shadow-xl shadow-brand-purple/5">
        <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-brand-navy">
          <Clock className="h-4 w-4 text-brand-purple" />
          Business Hours
        </h3>
        <ul className="mt-4 space-y-2.5">
          {SITE.hours.map((h) => (
            <li
              key={h.day}
              className="flex items-center justify-between text-sm text-brand-slate"
            >
              <span>{h.day}</span>
              <span className="font-medium text-brand-navy">{h.time}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl border border-brand-navy/8 bg-white p-7 shadow-xl shadow-brand-purple/5">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-navy">
          Follow Us
        </h3>
        <div className="mt-4 flex gap-3">
          {Object.entries(SITE.socials).map(([key, href]) => (
            <a
              key={key}
              href={href}
              aria-label={key}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-navy/10 text-brand-slate transition-colors duration-300 hover:border-brand-purple hover:text-brand-purple"
            >
              <SocialIcon name={key} className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
