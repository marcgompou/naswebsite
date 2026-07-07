"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";

type FormMessages = Messages["contact"]["form"];

const req = " *";

export function ContactForm({
  locale,
  form: m,
}: {
  locale: Locale;
  form: FormMessages;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const body = {
      name: String(fd.get("name") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      company: String(fd.get("company") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      message: String(fd.get("message") ?? ""),
      locale,
    };

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        setStatus("err");
        return;
      }
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("err");
    }
  }

  const labelClass = "mb-2 block text-sm font-semibold text-brand-navy";
  const inputClass =
    "min-h-12 w-full rounded-xl border border-stone-200 bg-stone-50/80 px-4 text-sm text-brand-navy shadow-inner placeholder:text-stone-400 transition focus:border-brand-accent focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-accent/20";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <div>
        <label htmlFor="contact-name" className={labelClass}>
          {m.name}
          <span className="font-normal text-red-600">{req}</span>
        </label>
        <input id="contact-name" name="name" required autoComplete="name" className={inputClass} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            {m.email}
            <span className="font-normal text-red-600">{req}</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className={labelClass}>
            {m.phone}
          </label>
          <input id="contact-phone" name="phone" type="tel" autoComplete="tel" className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="contact-subject" className={labelClass}>
          {m.subject}
          <span className="font-normal text-red-600">{req}</span>
        </label>
        <input id="contact-subject" name="subject" required autoComplete="off" className={inputClass} />
      </div>
      <div>
        <label htmlFor="contact-company" className={labelClass}>
          {m.company}
        </label>
        <input
          id="contact-company"
          name="company"
          autoComplete="organization"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="contact-message" className={labelClass}>
          {m.message}
          <span className="font-normal text-red-600">{req}</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          className={`${inputClass} resize-y py-3 leading-relaxed`}
        />
      </div>
      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex min-h-12 min-w-[11rem] items-center justify-center rounded-xl bg-brand-gold px-8 text-sm font-semibold text-white shadow-md transition hover:brightness-95 disabled:opacity-60"
        >
          {status === "loading" ? m.sending : m.submit}
        </button>
        {status === "ok" ? (
          <p className="text-sm font-medium text-emerald-700" role="status">
            {m.success}
          </p>
        ) : null}
        {status === "err" ? (
          <p className="text-sm font-medium text-red-700" role="alert">
            {m.error}
          </p>
        ) : null}
      </div>
    </form>
  );
}
