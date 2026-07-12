"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { SITE } from "@/lib/site";

export default function BookingHero() {
  const badgeRef = useRef(null);
  const headingRef = useRef(null);
  const subRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(
      badgeRef.current,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6 }
    )
      .fromTo(
        headingRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.3"
      )
      .fromTo(
        subRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        "-=0.4"
      );
    return () => tl.kill();
  }, []);

  return (
    <section className="relative overflow-hidden pt-12 pb-8 md:pt-16 md:pb-10">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-brand-purple/15 blur-3xl" />
      </div>

      <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
        <div
          ref={badgeRef}
          className="inline-flex items-center gap-2 rounded-full border border-brand-purple/20 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-purple-dark backdrop-blur-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand-purple" />
          Discovery Call
        </div>
        <h1
          ref={headingRef}
          className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-brand-navy sm:text-5xl"
        >
          Book a{" "}
          <span className="bg-gradient-to-r from-brand-purple to-brand-indigo bg-clip-text text-transparent italic">
            15-min call
          </span>
        </h1>
        <p ref={subRef} className="mx-auto mt-6 max-w-xl text-base text-brand-slate md:text-lg">
          Pick a time that works for you, or email us directly at{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="font-semibold text-brand-navy underline decoration-brand-purple/40 underline-offset-4 hover:text-brand-purple"
          >
            {SITE.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
