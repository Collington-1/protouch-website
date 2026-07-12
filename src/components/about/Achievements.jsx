"use client";

import { Trophy, Users, Globe, Clock4 } from "lucide-react";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";

const STATS = [
  { icon: Trophy, to: 120, suffix: "+", label: "Projects Delivered" },
  { icon: Users, to: 98, suffix: "%", label: "Client Satisfaction" },
  { icon: Globe, to: 12, suffix: "+", label: "Industries Served" },
  { icon: Clock4, to: 6, suffix: "+", label: "Years of Experience" },
];

export default function Achievements() {
  return (
    <section className="relative py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal
          stagger={0.08}
          y={24}
          className="grid grid-cols-2 gap-6 rounded-3xl border border-brand-navy/8 bg-white p-8 shadow-xl shadow-brand-purple/5 md:grid-cols-4 md:p-12"
        >
          {STATS.map(({ icon: Icon, to, suffix, label }) => (
            <div key={label} className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-lavender text-brand-purple">
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-4 text-3xl font-extrabold text-brand-navy md:text-4xl">
                <Counter to={to} suffix={suffix} />
              </p>
              <p className="mt-1 text-xs uppercase tracking-wide text-brand-slate">
                {label}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
