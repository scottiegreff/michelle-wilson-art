"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { inquiryTypes, isInquiryType, type InquiryType } from "@/lib/inquiries";

type FormState = {
  name: string;
  email: string;
  type: string;
  message: string;
};

/**
 * The form on /inquiries, as rendered on the server and before the URL is read.
 * Use <InquiriesFormFromUrl /> on the page; this is its fallback.
 */
export default function InquiriesForm({ initialType = "" }: { initialType?: InquiryType | "" }) {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    type: initialType,
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Partial<FormState>>({});

  function validate() {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email";
    if (!form.type) e.type = "Please select an inquiry type";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  }

  return (
    <div id="inquiry-form" className="scroll-mt-24">
      <div className="border-t border-muted pt-16">
        {status === "sent" ? (
          <div className="py-16 text-center" role="status">
            <p className="font-serif italic font-light text-xl md:text-2xl text-foreground leading-relaxed max-w-xl mx-auto">
              Thank you for reaching out. Your message has been sent, and I look
              forward to connecting with you.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-x-16">

            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="inquiry-name" className="font-sans font-light text-[10px] tracking-[0.25em] uppercase text-accent">
                Name
              </label>
              <input
                type="text"
                id="inquiry-name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full bg-transparent border-b border-muted focus:border-foreground outline-none pb-2.5 font-sans font-light text-sm text-foreground placeholder:text-muted transition-colors"
              />
              {errors.name && (
                <p className="font-sans text-xs text-red-400">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="inquiry-email" className="font-sans font-light text-[10px] tracking-[0.25em] uppercase text-accent">
                Email
              </label>
              <input
                type="email"
                id="inquiry-email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full bg-transparent border-b border-muted focus:border-foreground outline-none pb-2.5 font-sans font-light text-sm text-foreground placeholder:text-muted transition-colors"
              />
              {errors.email && (
                <p className="font-sans text-xs text-red-400">{errors.email}</p>
              )}
            </div>

            {/* Inquiry type */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="inquiry-type" className="font-sans font-light text-[10px] tracking-[0.25em] uppercase text-accent">
                Type of Inquiry
              </label>
              <select
                id="inquiry-type"
                name="type"
                value={form.type}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-muted focus:border-foreground outline-none pb-2.5 font-sans font-light text-sm text-foreground transition-colors appearance-none cursor-pointer"
              >
                <option value="" disabled>
                  Select a type
                </option>
                {inquiryTypes.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
              {errors.type && (
                <p className="font-sans text-xs text-red-400">{errors.type}</p>
              )}
            </div>

            {/* Message — spans full width */}
            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label htmlFor="inquiry-message" className="font-sans font-light text-[10px] tracking-[0.25em] uppercase text-accent">
                Message
              </label>
              <textarea
                id="inquiry-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your interest..."
                rows={5}
                className="w-full bg-transparent border-b border-muted focus:border-foreground outline-none pb-2.5 font-sans font-light text-sm text-foreground placeholder:text-muted transition-colors resize-none"
              />
              {errors.message && (
                <p className="font-sans text-xs text-red-400">{errors.message}</p>
              )}
            </div>

            {status === "error" && (
              <p className="font-sans text-xs text-red-400 md:col-span-2">
                Something went wrong. Please try again or email directly.
              </p>
            )}

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="px-8 py-3 bg-foreground text-background font-sans font-light text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors duration-200 disabled:opacity-50"
              >
                {status === "sending" ? "Sending…" : "Send Message"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/**
 * The form with its inquiry type taken from the URL, e.g.
 * /inquiries?type=commission#inquiry-form (see inquiryFormHref).
 * Render inside <Suspense fallback={<InquiriesForm />}>.
 */
export function InquiriesFormFromUrl() {
  const type = useSearchParams().get("type");
  return <InquiriesForm initialType={isInquiryType(type) ? type : ""} />;
}
