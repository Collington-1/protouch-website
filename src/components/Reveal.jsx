"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Scroll-triggered reveal wrapper. When `stagger` is set, animates the
 * direct children individually instead of the container as a whole.
 */
export default function Reveal({
  children,
  className,
  as: Tag = "div",
  y = 32,
  x = 0,
  scale = 1,
  rotate = 0,
  delay = 0,
  stagger = 0,
  duration = 0.8,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      gsap.set(stagger ? Array.from(el.children) : el, {
        opacity: 1,
        clearProps: "all",
      });
      return;
    }

    const targets = stagger ? Array.from(el.children) : el;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y, x, scale, rotate },
        {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          rotate: 0,
          duration,
          ease: "power3.out",
          delay,
          stagger: stagger || 0,
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [y, x, scale, rotate, delay, stagger, duration]);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
