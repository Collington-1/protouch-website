"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { whatsappLink } from "@/lib/site";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const mobileItemsRef = useRef([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!navRef.current) return;
    gsap.fromTo(
      navRef.current,
      { y: -40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    );
  }, []);

  useEffect(() => {
    if (open) {
      gsap.fromTo(
        mobileItemsRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", stagger: 0.06 }
      );
    }
  }, [open]);

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-brand-soft-white/70 backdrop-blur-xl shadow-[0_1px_0_0_rgba(96,104,184,0.08)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="ProTouch Website Services"
            width={40}
            height={40}
            className="h-9 w-9 object-contain"
            priority
          />
          <span className="text-sm font-bold tracking-tight text-brand-navy md:text-base">
            PROTOUCH
          </span>
        </Link>

        <ul className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="group relative">
              <Link
                href={link.href}
                className="text-sm font-medium text-brand-charcoal/80 transition-colors hover:text-brand-purple"
              >
                {link.label}
              </Link>
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-brand-purple transition-all duration-300 ease-out group-hover:w-full" />
            </li>
          ))}
        </ul>

        <a
          href={whatsappLink("Hi ProTouch, I'd like to book a call.")}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-1.5 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-purple hover:shadow-lg hover:shadow-brand-purple/30 md:inline-flex"
        >
          Book a Call
          <ArrowUpRight className="h-4 w-4" />
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          className="text-brand-navy md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-brand-purple/10 bg-brand-soft-white/95 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-1 px-6 py-4">
            {NAV_LINKS.map((link, i) => (
              <li
                key={link.href}
                ref={(el) => (mobileItemsRef.current[i] = el)}
              >
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-medium text-brand-navy"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li ref={(el) => (mobileItemsRef.current[NAV_LINKS.length] = el)}>
              <a
                href={whatsappLink("Hi ProTouch, I'd like to book a call.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-brand-navy px-5 py-3 text-sm font-semibold text-white"
              >
                Book a Call
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
