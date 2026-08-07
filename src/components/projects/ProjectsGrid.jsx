"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Target, AlertTriangle, Lightbulb, ImageOff } from "lucide-react";
import Reveal from "@/components/Reveal";
import { getProjectsByType, getCategories } from "@/lib/projects";

export default function ProjectsGrid({ type }) {
  const projects = useMemo(() => getProjectsByType(type), [type]);
  const categories = useMemo(() => getCategories(projects), [projects]);
  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((p) => p.category === active),
    [projects, active]
  );

  return (
    <section className="relative py-4 pb-24 md:pb-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal
          stagger={0.04}
          y={12}
          className="flex flex-wrap justify-center gap-2.5"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? "border-brand-purple bg-brand-purple text-white shadow-md shadow-brand-purple/25"
                  : "border-brand-navy/12 text-brand-slate hover:border-brand-purple/40 hover:text-brand-purple"
              }`}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        <div className="mt-16 flex flex-col gap-16">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <Reveal
      as="article"
      id={project.slug}
      y={28}
      className="scroll-mt-28 overflow-hidden rounded-3xl border border-brand-navy/8 bg-white shadow-xl shadow-brand-purple/5"
    >
      <div className="grid gap-0 lg:grid-cols-5">
        <div className="group relative lg:col-span-3">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-lavender">
            {project.image ? (
              <>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(min-width: 1024px) 60vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand-lavender to-white text-brand-purple/40">
                <ImageOff className="h-8 w-8" />
                <span className="text-xs font-medium text-brand-slate">
                  Screenshot coming soon
                </span>
              </div>
            )}
          </div>
          {project.gallery.length > 1 && (
            <div className="flex gap-2 overflow-x-auto p-3">
              {project.gallery.map((src) => (
                <div
                  key={src}
                  className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-brand-navy/8 bg-brand-lavender"
                >
                  <Image
                    src={src}
                    alt={`${project.title} screenshot`}
                    fill
                    className="object-cover object-top"
                    sizes="96px"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="min-w-0 p-7 lg:col-span-2 lg:p-9">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-purple">
            {project.industry}
          </span>
          <h3 className="mt-2 text-2xl font-bold text-brand-navy">
            {project.title}
          </h3>
          <p className="mt-2 text-sm text-brand-slate">{project.tagline}</p>

          <dl className="mt-6 space-y-4">
            <CaseField icon={Target} label="Goal" value={project.goal} />
            <CaseField
              icon={AlertTriangle}
              label="Challenge"
              value={project.challenge}
            />
            <CaseField
              icon={Lightbulb}
              label="Solution"
              value={project.solution}
            />
          </dl>

          <div className="mt-6">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full bg-brand-purple px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-purple/25 transition-all duration-300 hover:bg-brand-purple-dark hover:shadow-lg hover:shadow-brand-purple/30"
              >
                Visit Site
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ) : (
              <span
                aria-disabled="true"
                title="Live link coming soon"
                className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full bg-brand-navy/8 px-5 py-2.5 text-sm font-semibold text-brand-slate"
              >
                Visit Site
                <ArrowUpRight className="h-4 w-4" />
              </span>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-brand-navy/10 px-3 py-1 text-xs font-medium text-brand-navy"
              >
                {tech}
              </span>
            ))}
          </div>

          <a
            href="/contact"
            className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy transition-colors hover:text-brand-purple"
          >
            Start a similar project
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </Reveal>
  );
}

function CaseField({ icon: Icon, label, value }) {
  return (
    <div className="flex gap-3">
      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-lavender text-brand-purple">
        <Icon className="h-3.5 w-3.5" />
      </div>
      <div>
        <dt className="text-xs font-semibold uppercase tracking-wide text-brand-navy">
          {label}
        </dt>
        <dd className="mt-0.5 text-sm leading-relaxed text-brand-slate">
          {value}
        </dd>
      </div>
    </div>
  );
}
