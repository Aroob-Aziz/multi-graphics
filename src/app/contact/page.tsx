import type { Metadata } from "next";
import { site, whatsappLink } from "@/lib/site";
import { PageHero, SectionHeading } from "@/components/ui";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";

export const metadata: Metadata = {
  title: "Contact Waseem Multi Graphics | Request a Free Quote",
  description:
    "Contact Waseem Multi Graphics for printing, signage, CNC, fabrication, etching, reflective signage, customized products and creative work.",
};

const details = [
  { icon: "📞", label: "Phone", value: site.phones.join(", ") },
  { icon: "💬", label: "WhatsApp", value: `+${site.whatsapp}` },
  { icon: "✉️", label: "Email", value: site.email },
  { icon: "📍", label: "Address", value: site.address },
  { icon: "🕘", label: "Business Hours", value: site.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Contact us for printing, signage, CNC, fabrication, etching, reflective signage, customized products and creative work."
      />

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          {/* Details */}
          <div>
            <SectionHeading eyebrow="Get in Touch" title="Contact Waseem Multi Graphics" />
            <ul className="mt-8 space-y-5">
              {details.map((d) => (
                <li key={d.label} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-orange/10 text-xl">
                    {d.icon}
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{d.label}</p>
                    <p className="font-medium text-navy">{d.value}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={whatsappLink("Hello Waseem Multi Graphics, I would like to enquire about your services.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-white hover:opacity-90"
              >
                💬 Chat on WhatsApp
              </a>
              <a
                href={`tel:${site.phones[0].replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center gap-2 rounded-lg border-2 border-navy px-5 py-3 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
              >
                📞 Call Now
              </a>
            </div>

            {/* Map placeholder */}
            <div className="mt-8 flex h-56 items-center justify-center rounded-xl border border-dashed border-brdr bg-muted text-center text-sm text-slate-500">
              🗺️ Add your Google Maps location embed here
            </div>
          </div>

          {/* Form */}
          <div>
            <div className="rounded-xl border border-brdr bg-white p-6 sm:p-8">
              <h3 className="mb-6 text-xl font-bold text-navy">Send Us a Message</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-muted">
        <div className="container-x">
          <SectionHeading center eyebrow="Questions" title="Frequently Asked Questions" />
          <div className="mt-12">
            <Faq />
          </div>
        </div>
      </section>
    </>
  );
}
