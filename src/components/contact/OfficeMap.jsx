"use client";

import { MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";
import { SITE } from "@/lib/site";

export default function OfficeMap() {
  return (
    <section className="relative py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal
          y={28}
          className="group relative overflow-hidden rounded-3xl border border-brand-navy/8 shadow-xl shadow-brand-purple/5"
        >
          <div className="relative h-80 w-full overflow-hidden bg-brand-lavender md:h-96">
            <iframe
              title="ProTouch Website Services office location"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                SITE.address
              )}&output=embed`}
              className="absolute inset-0 h-full w-full border-0 grayscale-[15%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/90 px-4 py-3 shadow-lg shadow-brand-purple/10 backdrop-blur-sm">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-purple text-white">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-brand-navy">
                  ProTouch Website Services
                </p>
                <p className="max-w-xs text-xs text-brand-slate">
                  {SITE.address}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
