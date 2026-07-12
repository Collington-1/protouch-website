"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import SocialIcon from "@/components/SocialIcon";
import { SITE } from "@/lib/site";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const SERVICES = [
  { href: "/#services", label: "Website Development" },
  { href: "/#services", label: "App Development" },
  { href: "/#services", label: "eCommerce Development" },
  { href: "/#services", label: "UI/UX Design" },
  { href: "/#services", label: "SEO / Social Media Management" },
  { href: "/#services", label: "Meta Ads Specialist" },
];

const SOCIALS = [
  { href: SITE.socials.facebook, label: "Facebook", icon: "facebook" },
  { href: SITE.socials.instagram, label: "Instagram", icon: "instagram" },
  { href: SITE.socials.linkedin, label: "LinkedIn", icon: "linkedin" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <footer className="border-t border-brand-purple/10 bg-brand-navy text-brand-lavender">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="ProTouch Website Services"
                width={44}
                height={44}
                className="h-10 w-10 object-contain"
              />
              <span className="text-base font-bold tracking-tight text-white">
                PROTOUCH
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-lavender/70">
              Premium web &amp; app development for startups, enterprises, and
              government agencies who expect exceptional craft.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ href, label, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-brand-lavender/80 transition-colors duration-300 hover:border-brand-purple hover:text-white"
                >
                  <SocialIcon name={icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-lavender/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-3">
              {SERVICES.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-lavender/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">
              Stay in the loop
            </h3>
            <p className="mt-4 text-sm text-brand-lavender/70">
              Product insights and case studies, occasionally.
            </p>
            <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-brand-lavender/40 outline-none transition-all focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/30"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-purple text-white transition-transform duration-300 hover:scale-105"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            <p
              className={`mt-2 text-xs text-brand-purple-light transition-opacity duration-300 ${
                submitted ? "opacity-100" : "opacity-0"
              }`}
            >
              Thanks — you&apos;re subscribed.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-brand-lavender/50 md:flex-row">
          <p>
            &copy; {new Date().getFullYear()} ProTouch Website Services. All
            rights reserved.
          </p>
          <p>Designed &amp; built with care.</p>
        </div>
      </div>
    </footer>
  );
}
