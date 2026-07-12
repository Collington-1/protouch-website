"use client";

import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function CompanyStory() {
  return (
    <section className="relative py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <Reveal x={-24} y={0} className="min-w-0">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-purple">
              Our Story
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
              Built by people who care about the details
            </h2>
            <div className="mt-6 space-y-4 text-brand-slate">
              <p>
                ProTouch Website Services started with a simple frustration:
                too many businesses were being sold generic templates dressed
                up as custom design. We set out to do it differently —
                treating every engagement, regardless of size, with the same
                rigor as a flagship product launch.
              </p>
              <p>
                Since then, we&apos;ve partnered with nonprofits, real estate
                firms, retail brands, and public sector organizations to
                design and build digital products that hold up under real
                scrutiny — not just at launch, but years later.
              </p>
              <p>
                Today, we&apos;re a full-service studio spanning web
                development, mobile apps, UI/UX design, and long-term
                technical partnership.
              </p>
            </div>
          </Reveal>

          <Reveal x={24} y={0} className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-brand-navy/8 shadow-xl shadow-brand-purple/10">
              <Image
                src="/team/founder.jpg"
                alt="Okezie Collington, Founder of ProTouch Website Services"
                fill
                className="object-cover object-top"
                sizes="(min-width: 768px) 40vw, 90vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-brand-navy/0 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/50 bg-white/70 p-5 backdrop-blur-xl">
                <p className="text-sm font-semibold text-brand-navy">
                  Founded by Okezie Collington
                </p>
                <p className="mt-1 text-xs text-brand-slate">
                  Enterprise Website Development Executive, Business
                  Developer &amp; eCommerce Manager
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
