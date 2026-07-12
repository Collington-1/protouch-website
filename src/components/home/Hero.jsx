"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, PlayCircle } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { whatsappLink } from "@/lib/site";

const LINES = [
  { text: "We craft digital products", accent: false },
  { text: "that move businesses forward.", accent: true },
];

// Real project screenshot (M Pizzas) used to fill the device mockups below,
// cropped differently per device to suggest a responsive view of the same
// site.
const SHOWCASE_IMAGE = "/projects/m-pizzas.png";

export default function Hero() {
  const lineRefs = useRef([]);
  const subRef = useRef(null);
  const ctaRef = useRef(null);
  const badgeRef = useRef(null);
  const devicesRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      badgeRef.current,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6 }
    )
      .fromTo(
        lineRefs.current.map((el) => el.firstChild),
        { yPercent: 110 },
        { yPercent: 0, duration: 0.8, stagger: 0.12 },
        "-=0.3"
      )
      .fromTo(
        subRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        "-=0.4"
      )
      .fromTo(
        devicesRef.current,
        { scale: 0.94, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1 },
        "-=0.5"
      )
      .fromTo(
        ctaRef.current.children,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
        "-=0.6"
      );

    return () => tl.kill();
  }, []);

  return (
    <section className="relative overflow-hidden pt-10 pb-10 md:pt-24 md:pb-28">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-brand-purple/15 blur-3xl animate-float-slow" />
        <div className="absolute right-[-10%] top-[20%] h-[24rem] w-[24rem] rounded-full bg-brand-indigo/15 blur-3xl animate-float-slower" />
        <div className="absolute left-[-8%] bottom-[-10%] h-[22rem] w-[22rem] rounded-full bg-brand-lavender blur-3xl" />
      </div>

      <div className="mx-auto flex max-w-5xl flex-col items-center px-6 text-center md:px-10">
        <div
          ref={badgeRef}
          className="order-1 inline-flex items-center gap-2 rounded-full border border-brand-purple/20 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-purple-dark backdrop-blur-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand-purple" />
          Web &amp; App Development Agency
        </div>

        <h1 className="order-2 mt-4 max-w-3xl text-[1.75rem] font-semibold leading-[1.2] tracking-tight text-brand-navy sm:text-5xl sm:leading-[1.1] lg:text-6xl">
          {LINES.map((line, i) => (
            <span
              key={line.text}
              className="block overflow-hidden"
              ref={(el) => (lineRefs.current[i] = el)}
            >
              <span className="block">
                {line.accent ? (
                  <span className="bg-gradient-to-r from-brand-purple to-brand-indigo bg-clip-text text-transparent">
                    {line.text}
                  </span>
                ) : (
                  line.text
                )}
              </span>
            </span>
          ))}
        </h1>

        <p
          ref={subRef}
          className="order-3 mx-auto mt-6 hidden max-w-2xl text-base font-normal leading-relaxed text-brand-slate md:block md:text-lg"
        >
          ProTouch Website Services partners with startups, SMEs,
          enterprises, and government agencies to design and engineer
          digital products with enterprise-grade craft — from first
          wireframe to production launch.
        </p>

        <div
          ref={devicesRef}
          className="relative order-3 mt-8 w-full md:order-5 md:mt-16"
        >
          <HeroDevices />
        </div>

        <div
          ref={ctaRef}
          className="order-4 mt-2 flex flex-wrap items-center justify-center gap-4 md:mt-9"
        >
          <a
            href={whatsappLink("Hi ProTouch, I'd like to start a project.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-navy px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-navy/20 transition-all duration-300 hover:bg-brand-purple hover:shadow-brand-purple/30"
          >
            Start Your Project
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-full border border-brand-navy/15 px-7 py-3.5 text-sm font-semibold text-brand-navy transition-all duration-300 hover:border-brand-purple hover:text-brand-purple"
          >
            <PlayCircle className="h-4 w-4" />
            View Our Work
          </Link>
        </div>
      </div>
    </section>
  );
}

function DeviceScreen({ sizes }) {
  return (
    <div className="relative h-full w-full bg-white">
      <Image
        src={SHOWCASE_IMAGE}
        alt="M Pizzas — a website built by ProTouch, shown across devices"
        fill
        className="object-cover object-top"
        sizes={sizes}
      />
      {/* Glass glare for realism */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent" />
    </div>
  );
}

function HeroDevices() {
  return (
    <div className="relative pb-10 md:pb-20">
      {/* Gradient glow behind the device cluster */}
      <div className="absolute inset-x-[8%] top-0 -z-10 aspect-[16/10] rounded-[3rem] bg-gradient-to-br from-brand-purple/25 via-brand-indigo/15 to-transparent blur-3xl" />

      {/* Laptop — center, largest */}
      <div className="relative z-10 mx-auto w-[80%] sm:w-[64%]">
        <div className="rounded-t-xl border-[3px] border-b-0 border-brand-navy bg-gradient-to-b from-[#2a2d55] to-brand-navy shadow-2xl shadow-brand-purple/20">
          <div className="flex items-center justify-center py-1">
            <span className="h-1 w-1 rounded-full bg-white/30" />
          </div>
          <div className="aspect-[16/10] overflow-hidden rounded-b-sm">
            <DeviceScreen sizes="(min-width: 768px) 40vw, 60vw" />
          </div>
        </div>
        <div className="relative mx-auto h-3 w-[104%] max-w-none rounded-b-xl bg-gradient-to-b from-brand-navy to-[#2a2d55] shadow-lg">
          <span className="absolute left-1/2 top-0 h-1.5 w-14 -translate-x-1/2 rounded-b-md bg-black/20" />
        </div>
      </div>

      {/* Tablet — bottom-left, tilted */}
      <div className="animate-float-slow absolute -left-1 bottom-0 z-20 w-[36%] -rotate-[10deg] sm:w-[26%] md:-left-4">
        <div className="overflow-hidden rounded-2xl border-2 border-brand-navy bg-brand-navy shadow-2xl shadow-brand-navy/30">
          <div className="mb-0.5 flex justify-center pt-0.5">
            <span className="h-1 w-1 rounded-full bg-white/30" />
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-lg">
            <DeviceScreen sizes="20vw" />
          </div>
        </div>
      </div>

      {/* Mobile — bottom-right, tilted */}
      <div className="animate-float-slower absolute -right-1 bottom-[-6%] z-20 w-[20%] rotate-[12deg] sm:w-[15%] md:-right-4">
        <div className="overflow-hidden rounded-[1.4rem] border-2 border-brand-navy bg-brand-navy shadow-2xl shadow-brand-navy/30">
          <div className="relative aspect-[9/19] overflow-hidden rounded-md">
            <span className="absolute left-1/2 top-1 z-10 h-1 w-6 -translate-x-1/2 rounded-full bg-black/40" />
            <DeviceScreen sizes="12vw" />
          </div>
        </div>
      </div>

      {/* Floating accent badges */}
      <div className="absolute left-[6%] top-[8%] z-30 hidden items-center gap-1.5 rounded-full border border-white/50 bg-white/80 px-3 py-1.5 text-xs font-semibold text-brand-navy shadow-lg shadow-brand-purple/10 backdrop-blur-xl sm:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
        Fully Responsive
      </div>
      <div className="absolute right-[8%] top-[18%] z-30 hidden rounded-full border border-white/50 bg-white/80 px-3 py-1.5 text-xs font-semibold text-brand-purple-dark shadow-lg shadow-brand-purple/10 backdrop-blur-xl sm:block">
        99.98% Uptime
      </div>
    </div>
  );
}
