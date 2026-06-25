"use client";

import { useState } from "react";
import { quoteServices, whatsappLink } from "@/lib/site";

const inputCls =
  "w-full rounded-lg border border-brdr bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition-colors focus:border-orange focus:ring-2 focus:ring-orange/20";
const labelCls = "mb-1.5 block text-sm font-medium text-navy";

export default function QuoteForm() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    location: "",
    service: "",
    quantity: "",
    width: "",
    height: "",
    material: "",
    color: "",
    usage: "",
    installation: "No",
    date: "",
    budget: "",
    notes: "",
  });

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "Hello Waseem Multi Graphics, I would like to request a quotation.",
      "",
      `Name: ${form.name}`,
      form.company && `Company: ${form.company}`,
      `Phone: ${form.phone}`,
      form.email && `Email: ${form.email}`,
      form.location && `Project location: ${form.location}`,
      `Required service: ${form.service}`,
      form.quantity && `Quantity: ${form.quantity}`,
      (form.width || form.height) && `Dimensions: ${form.width || "?"} x ${form.height || "?"}`,
      form.material && `Material: ${form.material}`,
      form.color && `Colour: ${form.color}`,
      form.usage && `Indoor/Outdoor: ${form.usage}`,
      `Installation required: ${form.installation}`,
      form.date && `Required date: ${form.date}`,
      form.budget && `Estimated budget: ${form.budget}`,
      form.notes && `Additional instructions: ${form.notes}`,
    ].filter(Boolean);

    window.open(whatsappLink(lines.join("\n")), "_blank");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Customer info */}
      <fieldset>
        <legend className="mb-4 text-lg font-bold text-navy">Customer Information</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="name">Full name *</label>
            <input id="name" required className={inputCls} value={form.name} onChange={update("name")} />
          </div>
          <div>
            <label className={labelCls} htmlFor="company">Company name</label>
            <input id="company" className={inputCls} value={form.company} onChange={update("company")} />
          </div>
          <div>
            <label className={labelCls} htmlFor="phone">Phone / WhatsApp *</label>
            <input id="phone" required className={inputCls} value={form.phone} onChange={update("phone")} />
          </div>
          <div>
            <label className={labelCls} htmlFor="email">Email address</label>
            <input id="email" type="email" className={inputCls} value={form.email} onChange={update("email")} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="location">Project location</label>
            <input id="location" className={inputCls} value={form.location} onChange={update("location")} />
          </div>
        </div>
      </fieldset>

      {/* Project info */}
      <fieldset>
        <legend className="mb-4 text-lg font-bold text-navy">Project Information</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="service">Service required *</label>
            <select id="service" required className={inputCls} value={form.service} onChange={update("service")}>
              <option value="">Select a service…</option>
              {quoteServices.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="quantity">Required quantity</label>
            <input id="quantity" className={inputCls} value={form.quantity} onChange={update("quantity")} />
          </div>
          <div>
            <label className={labelCls} htmlFor="material">Preferred material</label>
            <input id="material" className={inputCls} value={form.material} onChange={update("material")} />
          </div>
          <div>
            <label className={labelCls} htmlFor="width">Width</label>
            <input id="width" className={inputCls} value={form.width} onChange={update("width")} />
          </div>
          <div>
            <label className={labelCls} htmlFor="height">Height</label>
            <input id="height" className={inputCls} value={form.height} onChange={update("height")} />
          </div>
          <div>
            <label className={labelCls} htmlFor="color">Preferred colour</label>
            <input id="color" className={inputCls} value={form.color} onChange={update("color")} />
          </div>
          <div>
            <label className={labelCls} htmlFor="usage">Indoor or outdoor use</label>
            <select id="usage" className={inputCls} value={form.usage} onChange={update("usage")}>
              <option value="">Select…</option>
              <option value="Indoor">Indoor</option>
              <option value="Outdoor">Outdoor</option>
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="installation">Installation required</label>
            <select id="installation" className={inputCls} value={form.installation} onChange={update("installation")}>
              <option value="No">No</option>
              <option value="Yes">Yes</option>
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="date">Required completion date</label>
            <input id="date" type="date" className={inputCls} value={form.date} onChange={update("date")} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="budget">Estimated budget</label>
            <input id="budget" className={inputCls} value={form.budget} onChange={update("budget")} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="notes">Additional instructions</label>
            <textarea id="notes" rows={4} className={inputCls} value={form.notes} onChange={update("notes")} />
          </div>
        </div>
      </fieldset>

      <div className="rounded-lg bg-muted p-4 text-sm text-slate-600">
        📎 Have a design, logo or reference image? After submitting, you can attach it directly in the
        WhatsApp chat that opens.
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-orange px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-orange-dark sm:w-auto"
      >
        Submit Quotation Request via WhatsApp
      </button>
    </form>
  );
}
