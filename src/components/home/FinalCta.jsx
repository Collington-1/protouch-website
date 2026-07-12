"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import Reveal from "@/components/Reveal";
import { whatsappLink } from "@/lib/site";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden py-16 md:py-20">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <Reveal
          scale={0.96}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-navy via-brand-navy to-brand-purple-dark px-8 py-16 text-center shadow-2xl shadow-brand-navy/30 md:px-16 md:py-20"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-purple/30 blur-3xl" />
            <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-brand-indigo/25 blur-3xl" />
          </div>

          <h2 className="relative text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            Let&apos;s build something
            <br />
            <span className="bg-gradient-to-r from-brand-purple-light to-white bg-clip-text text-transparent">
              exceptional together.
            </span>
          </h2>
          <p className="relative mx-auto mt-5 max-w-lg text-white/70">
            Tell us about your project and we&apos;ll get back to you within
            one business day with next steps.
          </p>

          <div className="relative mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappLink("Hi ProTouch, I'd like to start a project.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-navy shadow-lg transition-all duration-300 hover:scale-105"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-white/50"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
