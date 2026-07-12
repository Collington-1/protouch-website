"use client";

import Image from "next/image";
import Reveal from "@/components/Reveal";
import SocialIcon from "@/components/SocialIcon";

const TEAM = [
  {
    name: "Okezie Collington",
    role: "Founder",
    focus: "Strategy & Client Partnership",
    photo: "/team/founder.jpg",
  },
  {
    name: "Alex Agalabri",
    role: "Website Dev Lead",
    focus: "Web & Cloud Architecture",
    photo: "/team/alex-agalabri.jpg",
  },
  {
    name: "Daniel Kanu",
    role: "Graphics and UI/UX Lead",
    focus: "Design Systems & Visual Identity",
    photo: "/team/daniel-kanu.jpg",
  },
  {
    name: "Rita Akoke",
    role: "Content and SEO Lead",
    focus: "Technical SEO & Content Strategy",
    photo: "/team/rita-akoke.jpg",
  },
];

export default function Team() {
  return (
    <section className="relative py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-purple">
            Meet Our Team
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
            The people behind the craft
          </h2>
          <p className="mt-4 text-brand-slate">
            A small, senior team — every project gets direct access to the
            people actually doing the work.
          </p>
        </Reveal>

        <Reveal
          stagger={0.06}
          y={24}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="group rounded-2xl border border-brand-navy/8 bg-white p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-brand-purple/10"
            >
              <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full ring-2 ring-brand-purple/15 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  className="object-cover object-top"
                  sizes="80px"
                />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-brand-navy">
                {member.name}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-brand-purple-dark">
                {member.role}
              </p>
              <p className="mt-1 text-xs text-brand-slate">{member.focus}</p>
              <div className="mt-4 flex justify-center gap-2">
                <a
                  href="#"
                  aria-label={`${member.name} on LinkedIn`}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-brand-navy/10 text-brand-slate transition-colors duration-300 hover:border-brand-purple hover:text-brand-purple"
                >
                  <SocialIcon name="linkedin" className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
