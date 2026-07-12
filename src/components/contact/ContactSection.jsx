"use client";

import Reveal from "@/components/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";

export default function ContactSection() {
  return (
    <section className="relative pb-4">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <Reveal x={-24} y={0} className="min-w-0">
            <ContactForm />
          </Reveal>
          <Reveal x={24} y={0} className="min-w-0">
            <ContactInfo />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
