"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "@/components/Reveal";

const FAQS = [
  {
    q: "How long does a typical project take?",
    a: "Most marketing websites take 3–6 weeks, while web applications and mobile apps typically run 8–16 weeks depending on scope. We'll give you a firm timeline after discovery.",
  },
  {
    q: "Do you work with startups as well as enterprises?",
    a: "Yes. We tailor our process to fit — lean and fast for startups, and structured with compliance and stakeholder sign-off in mind for enterprises and government agencies.",
  },
  {
    q: "What's included after launch?",
    a: "Every project includes a post-launch support window. From there, we offer ongoing maintenance, monitoring, and optimization plans to fit your needs.",
  },
  {
    q: "Can you redesign our existing website without losing SEO rankings?",
    a: "Yes — redesign projects include a full SEO audit and migration plan (redirects, metadata, structured data) to protect and improve your existing rankings.",
  },
  {
    q: "Do you offer ongoing maintenance and support?",
    a: "Yes, we offer flexible maintenance plans covering updates, security monitoring, backups, and technical support after your site goes live.",
  },
  {
    q: "What technologies do you build with?",
    a: "We choose the right stack for the job — commonly Next.js, React, Laravel, WordPress, Node.js, and native/cross-platform mobile frameworks.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative py-16 md:py-20">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <Reveal className="text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-purple">
            FAQ
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
            Frequently asked questions
          </h2>
        </Reveal>

        <Reveal stagger={0.05} y={16} className="mt-14 flex flex-col gap-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border bg-white transition-colors duration-300 ${
                  isOpen ? "border-brand-purple/30" : "border-brand-navy/8"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-sm font-semibold text-brand-navy md:text-base">
                    {item.q}
                  </span>
                  <Plus
                    className={`h-5 w-5 shrink-0 text-brand-purple transition-transform duration-300 ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  />
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-500 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`px-6 pb-5 text-sm leading-relaxed text-brand-slate transition-opacity duration-300 ${
                        isOpen ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
