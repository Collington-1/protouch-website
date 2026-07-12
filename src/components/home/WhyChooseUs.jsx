"use client";

import { ShieldCheck, Rocket, Users, TrendingUp } from "lucide-react";
import Reveal from "@/components/Reveal";

const POINTS = [
  {
    icon: ShieldCheck,
    title: "Enterprise-grade reliability",
    desc: "Battle-tested processes, rigorous QA, and infrastructure built to scale with your business.",
  },
  {
    icon: Rocket,
    title: "Built for speed",
    desc: "Lean delivery cycles and clear milestones get your product to market faster.",
  },
  {
    icon: Users,
    title: "A true partner, not a vendor",
    desc: "Direct access to senior engineers and designers throughout the entire engagement.",
  },
  {
    icon: TrendingUp,
    title: "Results-driven craft",
    desc: "Every design decision is tied back to measurable business outcomes.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative hidden overflow-hidden bg-brand-navy py-16 text-white md:block md:py-20">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute right-[-10%] top-[-10%] h-[28rem] w-[28rem] rounded-full bg-brand-purple/20 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-10%] h-[24rem] w-[24rem] rounded-full bg-brand-indigo/15 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal x={-32} y={0} className="min-w-0">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-purple-light">
              Why Choose Us
            </span>
            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              A studio held to a{" "}
              <span className="bg-gradient-to-r from-brand-purple-light to-white bg-clip-text text-transparent">
                higher standard
              </span>
            </h2>
            <p className="mt-5 max-w-md text-white/70">
              We don&apos;t chase trends — we build durable, high-craft
              products that hold up under real-world scale, scrutiny, and
              growth.
            </p>
          </Reveal>

          <Reveal stagger={0.1} y={24} className="grid gap-5 sm:grid-cols-2">
            {POINTS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-brand-purple/40"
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
      </div>
    </section>
  );
}
