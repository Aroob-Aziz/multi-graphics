import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import QuoteForm from "@/components/QuoteForm";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a Free Quote",
  description:
    "Request a free quotation from Waseem Multi Graphics. Share your service, dimensions, quantity, material and reference design.",
};

export default function QuotePage() {
  return (
    <>
      <PageHero
        title="Request a Free Quotation"
        subtitle="Tell us what you need and our team will review your project requirements. Please provide accurate dimensions and quantities whenever possible."
      />

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-3">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="rounded-xl border border-brdr bg-white p-6 sm:p-8">
              <QuoteForm />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-xl border border-brdr bg-muted p-6">
              <h3 className="text-lg font-bold text-navy">Prefer to talk directly?</h3>
              <p className="mt-2 text-sm text-slate-600">
                Reach us on WhatsApp or call — we’re happy to advise on materials and pricing.
              </p>
              <div className="mt-4 space-y-2 text-sm">
                {site.phones.map((p) => (
                  <a
                    key={p}
                    href={`tel:${p.replace(/[^+\d]/g, "")}`}
                    className="block font-medium text-navy hover:text-orange"
                  >
                    📞 {p}
                  </a>
                ))}
                <a
                  href={whatsappLink("Hello Waseem Multi Graphics, I would like to request a quotation.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-medium text-navy hover:text-orange"
                >
                  💬 Chat on WhatsApp
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="block font-medium text-navy hover:text-orange"
                >
                  ✉️ {site.email}
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-brdr bg-navy p-6 text-white">
              <h3 className="text-lg font-bold">What helps us quote faster</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {["Required service", "Quantity & dimensions", "Preferred material & colour", "Project location", "Required completion date", "Design or reference image"].map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-orange">✓</span> {i}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
