"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const TESTIMONIALS = [
  {
    id: "sorokwu",
    name: "Emmanuel Sorokwu",
    role: "Director",
    company: "FOLLYMA INTERNATIONAL LIMITED",
    photo: "/testimonials/emmanuel-sorokwu.jpg",
    quote:
      "ProTouch understood the sensitivity of our mission immediately. The new site finally reflects the scale and trust of our work.",
  },
  {
    id: "gabriel",
    name: "Godwin Gabriel",
    role: "Chief Client Officer",
    company: "Boabab Nigeria Ltd",
    photo: "/testimonials/godwin-gabriel.jpg",
    quote:
      "Every detail feels intentional. Investors comment on the site before they even get to our pitch deck.",
  },
  {
    id: "abdu",
    name: "AbdulRahman Abdu",
    role: "Reforms Facilitator",
    company: "PLANE-FCDO",
    photo: "/testimonials/abdulrahman-abdu.jpg",
    quote:
      "Our conversion rate improved almost immediately after launch. The team clearly understands eCommerce, not just design.",
  },
  {
    id: "stanley",
    name: "Amarachi Stanley",
    role: "Business Process Improvement Consultant",
    company: "Marachconsul",
    photo: "/testimonials/amarachi-stanley.jpg",
    quote:
      "They took a complex booking process and made it feel effortless for our customers. Genuinely impressive craft.",
  },
];

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selected, setSelected] = useState(0);

  const scrollTo = useCallback((i) => emblaApi && emblaApi.scrollTo(i), [emblaApi]);
  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => emblaApi.off("select", onSelect);
  }, [emblaApi]);

  return (
    <section className="relative overflow-hidden py-16 md:py-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-lavender blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl px-6 md:px-10">
        <Reveal className="text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-purple">
            Client Testimonials
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
            Trusted by teams who expect more
          </h2>
        </Reveal>

        <Reveal className="mt-14">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {TESTIMONIALS.map((t) => (
                <div key={t.id} className="min-w-0 flex-[0_0_100%] px-2">
                  <div className="rounded-3xl border border-brand-navy/8 bg-white p-8 text-center shadow-xl shadow-brand-purple/5 md:p-12">
                    <Quote className="mx-auto h-8 w-8 text-brand-purple/30" />
                    <p className="mx-auto mt-6 max-w-xl text-lg font-medium leading-relaxed text-brand-navy md:text-xl">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="mt-6 flex justify-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-brand-purple text-brand-purple"
                        />
                      ))}
                    </div>
                    <div className="mt-6 flex items-center justify-center gap-4">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-brand-purple/15 transition-transform duration-300 hover:scale-105">
                        <Image
                          src={t.photo}
                          alt={t.name}
                          fill
                          className="object-cover object-top"
                          sizes="64px"
                        />
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-semibold text-brand-navy">
                          {t.name}
                        </p>
                        <p className="text-xs text-brand-slate">
                          {t.role}, {t.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={scrollPrev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-navy/15 text-brand-navy transition-colors duration-300 hover:border-brand-purple hover:text-brand-purple"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => scrollTo(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    selected === i ? "w-6 bg-brand-purple" : "w-1.5 bg-brand-navy/15"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={scrollNext}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-navy/15 text-brand-navy transition-colors duration-300 hover:border-brand-purple hover:text-brand-purple"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
