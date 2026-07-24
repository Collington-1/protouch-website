"use client";

import { useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { CheckCircle2, Loader2, Send } from "lucide-react";

const SERVICES = [
  "Website Development",
  "eCommerce Development",
  "Web Application",
  "Mobile App Development",
  "UI/UX Design",
  "Website Redesign",
  "Other",
];

const EMPTY = { name: "", email: "", phone: "", company: "", service: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const [submitError, setSubmitError] = useState("");
  const successRef = useRef(null);

  function update(field, value) {
    setValues((v) => ({ ...v, [field]: value }));
  }

  function validate() {
    const next = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = "Please enter a valid email.";
    }
    if (!values.message.trim()) next.message = "Tell us a bit about your project.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setSubmitError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setValues(EMPTY);

      if (successRef.current) {
        gsap.fromTo(
          successRef.current,
          { scale: 0.85, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5, ease: "power3.out" }
        );
      }
    } catch (err) {
      setStatus("idle");
      setSubmitError(err.message);
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        className="flex flex-col items-center justify-center rounded-3xl border border-brand-purple/20 bg-white p-12 text-center shadow-xl shadow-brand-purple/10"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-purple/10 text-brand-purple">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-5 text-xl font-bold text-brand-navy">
          Message sent
        </h3>
        <p className="mt-2 max-w-sm text-sm text-brand-slate">
          Thanks for reaching out. We&apos;ll get back to you within one
          business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-brand-purple hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-brand-navy/8 bg-white p-7 shadow-xl shadow-brand-purple/5 md:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" error={errors.name}>
          <input
            type="text"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            className={inputClass(errors.name)}
            placeholder="Jane Doe"
          />
        </Field>
        <Field label="Email" error={errors.email}>
          <input
            type="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            className={inputClass(errors.email)}
            placeholder="jane@company.com"
          />
        </Field>
        <Field label="Phone (optional)">
          <input
            type="tel"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={inputClass()}
            placeholder="+1 (555) 000-0000"
          />
        </Field>
        <Field label="Company (optional)">
          <input
            type="text"
            value={values.company}
            onChange={(e) => update("company", e.target.value)}
            className={inputClass()}
            placeholder="Company name"
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Service Interested In">
          <select
            value={values.service}
            onChange={(e) => update("service", e.target.value)}
            className={inputClass()}
          >
            <option value="">Select a service</option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Project Details" error={errors.message}>
          <textarea
            rows={5}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            className={inputClass(errors.message)}
            placeholder="Tell us about your project, timeline, and goals..."
          />
        </Field>
      </div>

      {submitError && (
        <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-navy px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-purple disabled:opacity-70 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <Send className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}

function inputClass(error) {
  return `w-full rounded-xl border bg-brand-soft-white px-4 py-3 text-sm text-brand-navy outline-none transition-all placeholder:text-brand-slate/50 focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/20 ${
    error ? "border-red-400" : "border-brand-navy/10"
  }`;
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wide text-brand-navy">
        {label}
      </span>
      <div className="mt-2">{children}</div>
      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </label>
  );
}
