"use client";

import { useState } from "react";
import { quoteServices, whatsappLink } from "@/lib/site";

const inputCls =
  "w-full rounded-lg border border-brdr bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition-colors focus:border-orange focus:ring-2 focus:ring-orange/20";
const labelCls = "mb-1.5 block text-sm font-medium text-navy";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "Hello Waseem Multi Graphics,",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email && `Email: ${form.email}`,
      form.service && `Service: ${form.service}`,
      "",
      form.message,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="cname">Full name *</label>
          <input id="cname" required className={inputCls} value={form.name} onChange={update("name")} />
        </div>
        <div>
          <label className={labelCls} htmlFor="cphone">Phone number *</label>
          <input id="cphone" required className={inputCls} value={form.phone} onChange={update("phone")} />
        </div>
        <div>
          <label className={labelCls} htmlFor="cemail">Email address</label>
          <input id="cemail" type="email" className={inputCls} value={form.email} onChange={update("email")} />
        </div>
        <div>
          <label className={labelCls} htmlFor="cservice">Required service</label>
          <select id="cservice" className={inputCls} value={form.service} onChange={update("service")}>
            <option value="">Select…</option>
            {quoteServices.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className={labelCls} htmlFor="cmessage">Message *</label>
        <textarea id="cmessage" required rows={5} className={inputCls} value={form.message} onChange={update("message")} />
      </div>
      <button
        type="submit"
        className="w-full rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-orange-dark sm:w-auto"
      >
        Send Message via WhatsApp
      </button>
    </form>
  );
}
