"use client";

import Link from "next/link";
import {
  Globe,
  Smartphone,
  ShoppingCart,
  PenTool,
  Search,
  Megaphone,
  ArrowUpRight,
} from "lucide-react";
import Reveal from "@/components/Reveal";

const SERVICES = [
  {
    icon: Globe,
    title: "Website Development",
    desc: "Fast, elegant, conversion-focused websites built for growth.",
  },
  {
    icon: Smartphone,
    title: "App Development",
    desc: "Native and cross-platform apps for iOS and Android.",
  },
  {
    icon: ShoppingCart,
    title: "eCommerce Development",
    desc: "High-performing online stores that turn visitors into buyers.",
  },
  {
    icon: PenTool,
    title: "UI/UX Design",
    desc: "Research-driven design systems people love to use.",
  },
  {
    icon: Search,
    title: "SEO / Social Media Management",
    desc: "Technical SEO and consistent social presence that drive qualified traffic.",
  },
  {
    icon: Megaphone,
    title: "Meta Ads Specialist",
    desc: "Targeted Facebook & Instagram ad campaigns built to convert.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-purple">
            What We Do
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
            Full-spectrum digital services
          </h2>
          <p className="mt-4 text-brand-slate">
            From first concept to long-term support, we cover every stage of
            building an exceptional digital product.
          </p>
        </Reveal>

        <Reveal
          as="div"
          stagger={0.06}
          y={24}
          className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-brand-navy/8 bg-white p-6 transition-all duration-300 hover:-translate-y-2.5 hover:scale-[1.02] hover:border-brand-purple/30 hover:shadow-xl hover:shadow-brand-purple/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-purple/10 to-brand-indigo/10 text-brand-purple transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-base font-semibold text-brand-navy">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                {desc}
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-purple opacity-0 transition-all duration-300 group-hover:opacity-100"
              >
                Learn More
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
