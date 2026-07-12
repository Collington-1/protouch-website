"use client";

import { Lightbulb, PenTool, Code2, Rocket, LifeBuoy } from "lucide-react";
import Reveal from "@/components/Reveal";

const STEPS = [
  {
    icon: Lightbulb,
    step: "01",
    title: "Discovery",
    desc: "We map your goals, users, and technical constraints before a single pixel is drawn.",
  },
  {
    icon: PenTool,
    step: "02",
    title: "Design",
    desc: "Wireframes and high-fidelity UI, refined through structured feedback rounds.",
  },
  {
    icon: Code2,
    step: "03",
    title: "Development",
    desc: "Clean, tested, production-grade engineering with regular milestone demos.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Launch",
    desc: "Rigorous QA, performance tuning, and a carefully orchestrated go-live.",
  },
  {
    icon: LifeBuoy,
    step: "05",
    title: "Grow & Support",
    desc: "Ongoing optimization, monitoring, and support as your product scales.",
  },
];

export default function Process() {
  return (
    <section className="relative bg-brand-navy py-16 md:bg-transparent md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-purple-light md:text-brand-purple">
            How We Work
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-brand-navy">
            A process built for clarity
          </h2>
          <p className="mt-4 text-white/70 md:text-brand-slate">
            Five deliberate phases keep every project transparent, on time,
            and aligned with your goals.
          </p>
        </Reveal>

        <Reveal
          stagger={0.08}
          y={28}
          className="relative mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5"
        >
          {STEPS.map(({ icon: Icon, step, title, desc }, i) => (
            <div
              key={step}
              className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-brand-purple/40 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none md:hover:border-0"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-purple to-brand-indigo text-white shadow-lg shadow-brand-purple/25 transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-6 w-6" />
              </div>
              <span className="mt-4 block text-xs font-bold tracking-widest text-white/50 md:text-brand-purple/50">
                {step}
              </span>
              <h3 className="mt-1 text-base font-semibold text-white md:text-brand-navy">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60 md:text-brand-slate">
                {desc}
              </p>
              {i < STEPS.length - 1 && (
                <div className="absolute right-[-1rem] top-7 hidden h-px w-8 bg-gradient-to-r from-brand-purple/30 to-transparent lg:block" />
              )}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
