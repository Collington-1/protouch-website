"use client";

import Link from "next/link";
import { Globe, AppWindow, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { getProjectsByType } from "@/lib/projects";

export default function ProjectsHub() {
  const websiteCount = getProjectsByType("website").length;
  const appCount = getProjectsByType("app").length;

  const CARDS = [
    {
      href: "/projects/websites",
      icon: Globe,
      title: "Websites",
      count: websiteCount,
      desc: "Marketing sites, storefronts, and institutional platforms built for real businesses.",
    },
    {
      href: "/projects/apps",
      icon: AppWindow,
      title: "Apps",
      count: appCount,
      desc: "Web applications and SaaS products engineered for real workflows.",
    },
  ];

  return (
    <section className="relative pb-24 md:pb-32">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <Reveal
          stagger={0.1}
          y={24}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2"
        >
          {CARDS.map(({ href, icon: Icon, title, count, desc }) => (
            <Link
              key={href}
              href={href}
              className="group relative overflow-hidden rounded-3xl border border-brand-navy/8 bg-white p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-purple/30 hover:shadow-xl hover:shadow-brand-purple/10 md:p-10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-purple to-brand-indigo text-white shadow-lg shadow-brand-purple/25 transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-6 w-6" />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-brand-navy">
                {title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                {desc}
              </p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-brand-purple">
                  {count} {count === 1 ? "project" : "projects"}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy transition-colors group-hover:text-brand-purple">
                  Explore
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
