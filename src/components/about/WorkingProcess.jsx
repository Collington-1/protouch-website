"use client";

import { Search, Layers, Rocket } from "lucide-react";
import Reveal from "@/components/Reveal";

const STEPS = [
  {
    icon: Search,
    title: "Understand",
    desc: "We start by deeply understanding your business, users, and constraints before proposing solutions.",
  },
  {
    icon: Layers,
    title: "Build",
    desc: "Design and development move in tight, transparent cycles with regular milestone reviews.",
  },
  {
    icon: Rocket,
    title: "Sustain",
    desc: "Launch is the beginning, not the end — we stay on as your long-term technical partner.",
  },
];

export default function WorkingProcess() {
  return (
    <section className="relative py-14 md:py-20">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-purple">
            How We Work
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
            Our working philosophy
          </h2>
        </Reveal>

        <Reveal
          stagger={0.1}
          y={24}
          className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3"
        >
          {STEPS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-purple to-brand-indigo text-white shadow-lg shadow-brand-purple/25">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-base font-semibold text-brand-navy">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                {desc}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
