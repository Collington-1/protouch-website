"use client";

import Reveal from "@/components/Reveal";

// PLACEHOLDER TIMELINE — replace stage labels with real founding year and
// milestone dates.
const MILESTONES = [
  {
    stage: "The Beginning",
    title: "ProTouch is founded",
    desc: "Started with a small team and a commitment to senior-level craft on every project.",
  },
  {
    stage: "Early Growth",
    title: "First enterprise & nonprofit partners",
    desc: "Expanded beyond small business sites into larger, more complex engagements.",
  },
  {
    stage: "Scaling Up",
    title: "Mobile & web application capability",
    desc: "Grew the team to deliver full product builds, not just marketing websites.",
  },
  {
    stage: "Today",
    title: "A full-service digital partner",
    desc: "Serving startups, SMEs, enterprises, and government agencies across multiple industries.",
  },
];

export default function Timeline() {
  return (
    <section className="relative py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-purple">
            Our Journey
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
            Company timeline
          </h2>
        </Reveal>

        <Reveal stagger={0.12} y={24} className="relative mt-16 space-y-10">
          <div className="absolute bottom-0 left-[7px] top-2 w-px bg-brand-purple/15" />
          {MILESTONES.map((m) => (
            <div key={m.stage} className="relative pl-10">
              <span className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-brand-purple bg-white" />
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-purple">
                {m.stage}
              </span>
              <h3 className="mt-1 text-lg font-semibold text-brand-navy">
                {m.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-brand-slate">
                {m.desc}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
