"use client";

import {
  Landmark,
  ShoppingBag,
  Building,
  Heart,
  GraduationCap,
  Home,
  Utensils,
  Plane,
  Briefcase,
} from "lucide-react";
import Reveal from "@/components/Reveal";

const INDUSTRIES = [
  { icon: Landmark, label: "Government & Public Sector" },
  { icon: ShoppingBag, label: "Retail & eCommerce" },
  { icon: Building, label: "Real Estate & Construction" },
  { icon: Heart, label: "Healthcare & Wellness" },
  { icon: GraduationCap, label: "Education & Nonprofits" },
  { icon: Home, label: "Hospitality" },
  { icon: Utensils, label: "Food & Beverage" },
  { icon: Plane, label: "Travel & Logistics" },
  { icon: Briefcase, label: "Finance & Professional Services" },
];

export default function Industries() {
  return (
    <section className="relative py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-purple">
            Industries We Serve
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
            Trusted across sectors
          </h2>
          <p className="mt-4 text-brand-slate">
            Our experience spans public and private sectors alike, each with
            their own compliance, scale, and user needs.
          </p>
        </Reveal>

        <Reveal
          stagger={0.05}
          y={20}
          className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {INDUSTRIES.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="group flex items-center gap-4 rounded-2xl border border-brand-navy/8 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-purple/30 hover:shadow-lg hover:shadow-brand-purple/10"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-lavender text-brand-purple transition-transform duration-300 group-hover:rotate-6">
                <Icon className="h-5 w-5" />
              </div>
              <span className="min-w-0 text-sm font-medium text-brand-navy">
                {label}
              </span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
