"use client";
import { useState } from "react";
import { submitInquiry } from "../../../lib/adminData";

export function ContactForm({ interest, message = "", options }: { interest: string; message?: string; options: string[] }) {
  const [ok, setOk] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (String(fd.get("website") || "")) { setOk(true); return; } // honeypot
    setPending(true);
    setError(undefined);
    const result = await submitInquiry({
      name: String(fd.get("name") || ""), company: String(fd.get("company") || ""),
      email: String(fd.get("email") || ""), phone: String(fd.get("phone") || ""),
      interest: String(fd.get("interest") || ""), message: String(fd.get("message") || ""),
    });
    setPending(false);
    if (result.ok) setOk(true); else setError(result.error);
  }

  if (ok) {
    return (
      <div className="card toast-in p-10 text-center" role="status">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </span>
        <p className="mt-5 font-brand text-2xl font-semibold text-navy">Thank you!</p>
        <p className="mt-2 text-muted">We have your message and will contact you soon to set up your free demo call.</p>
      </div>
    );
  }
  return (
    <form onSubmit={handleSubmit} className="card space-y-5 p-6 shadow-[0_40px_80px_-40px_rgb(31_67_194/0.4)] md:p-8">
      <div>
        <p className="font-brand text-xl font-semibold text-navy">Send us a message</p>
        <p className="mt-1 text-sm text-muted">Only your name is required. We reply every day, so you will hear from us soon.</p>
      </div>
      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label" htmlFor="name">Your name *</label><input id="name" name="name" className="input" required /></div>
        <div><label className="label" htmlFor="company">Business name</label><input id="company" name="company" className="input" /></div>
        <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" className="input" /></div>
        <div><label className="label" htmlFor="phone">Phone / WhatsApp</label><input id="phone" name="phone" className="input" /></div>
      </div>
      <div>
        <label className="label" htmlFor="interest">What are you interested in?</label>
        <select id="interest" name="interest" className="input" defaultValue={interest}>
          <option value="">Not sure yet</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="message">Tell us about your business</label>
        <textarea id="message" name="message" rows={5} className="input" defaultValue={message} placeholder="What do you sell, how do orders come in, and what's slowing you down?" />
      </div>
      {error && <p className="text-sm text-rose-600" role="alert">{error}</p>}
      <button className="btn-blue w-full disabled:opacity-60" disabled={pending}>{pending ? "Sending..." : "Send message"}</button>
    </form>
  );
}
