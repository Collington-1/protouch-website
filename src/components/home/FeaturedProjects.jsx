"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { PROJECTS } from "@/lib/projects";

const FEATURED_SLUGS = [
  "gve-group",
  "socialander",
  "crusadersterling-pensions",
  "gladmann-hotel",
  "hausworks",
  "checkers",
];
const FEATURED = FEATURED_SLUGS.map((slug) =>
  PROJECTS.find((p) => p.slug === slug)
);

export default function FeaturedProjects() {
  return (
    <section className="relative py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-purple">
            Featured Work
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
            Projects we&apos;re proud of
          </h2>
          <p className="mt-4 text-brand-slate">
            A selection of real engagements across energy, marketing,
            finance, hospitality, real estate, and food &amp; beverage
            sectors.
          </p>
        </Reveal>

        <div className="mt-16 flex flex-col gap-20">
          {FEATURED.map((project, i) => (
            <Reveal
              key={project.slug}
              x={i % 2 === 0 ? -24 : 24}
              className={`grid items-center gap-10 md:grid-cols-2 ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Link
                href={`/projects/websites#${project.slug}`}
                className="group relative block overflow-hidden rounded-2xl border border-brand-navy/8 shadow-xl shadow-brand-navy/5"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-brand-lavender">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-brand-navy/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="m-5 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-brand-navy">
                    View Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>

              <div className="min-w-0">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-purple">
                  {project.category}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-brand-navy">
                  {project.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-brand-slate">
                  {project.tagline}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-brand-lavender px-3 py-1 text-xs font-medium text-brand-purple-dark"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/projects/websites#${project.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy transition-colors hover:text-brand-purple"
                >
                  View Case Study
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-brand-navy/15 px-7 py-3.5 text-sm font-semibold text-brand-navy transition-all duration-300 hover:border-brand-purple hover:text-brand-purple"
          >
            View All Projects
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
