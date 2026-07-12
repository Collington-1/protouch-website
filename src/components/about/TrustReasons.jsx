"use client";

import { ShieldCheck, Clock, Target, MessageCircle } from "lucide-react";
import Reveal from "@/components/Reveal";

const REASONS = [
  {
    icon: ShieldCheck,
    title: "Senior craft, every time",
    desc: "No handoffs to junior teams — senior designers and engineers stay on your project end to end.",
  },
  {
    icon: Clock,
    title: "Reliable timelines",
    desc: "We scope realistically and communicate early if anything shifts. No surprises at the finish line.",
  },
  {
    icon: Target,
    title: "Outcome-focused",
    desc: "Every design and engineering decision is weighed against your actual business goals.",
  },
  {
    icon: MessageCircle,
    title: "Transparent communication",
    desc: "Regular check-ins, honest scoping, and direct access to the people building your product.",
  },
];

export default function TrustReasons() {
  return (
    <section className="relative bg-brand-navy py-14 text-white md:py-20">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute right-[-10%] top-[-10%] h-[26rem] w-[26rem] rounded-full bg-brand-purple/20 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-purple-light">
            Why Businesses Trust Us
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Trust, earned project by project
          </h2>
        </Reveal>

        <Reveal
          stagger={0.08}
          y={24}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {REASONS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-brand-purple/40"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-purple/20 text-brand-purple-light">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {desc}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
