import type { Metadata } from "next";
import { serviceDetails } from "@/lib/site";
import { PageHero, CheckList } from "@/components/ui";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Printing, Signage and Fabrication Services",
  description:
    "Complete printing, signage, fabrication and creative solutions — Panaflex, screen printing, CNC woodwork, metal fabrication, etching, reflective signage, shields and more.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="Waseem Multi Graphics offers complete printing, signage, fabrication and creative solutions."
      />

      {/* Quick anchor nav */}
      <section className="border-b border-brdr bg-muted">
        <div className="container-x flex flex-wrap gap-2 py-5">
          {serviceDetails.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-brdr bg-white px-3.5 py-1.5 text-xs font-medium text-navy transition-colors hover:bg-navy hover:text-white"
            >
              {s.title.split(" and ")[0].split(",")[0]}
            </a>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-x space-y-16">
          {serviceDetails.map((s, idx) => (
            <Reveal key={s.id}>
              <div id={s.id} className="scroll-mt-28 grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-1">
                  <span className="text-4xl font-extrabold text-orange/25">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-1 text-2xl font-extrabold text-navy">{s.title}</h2>
                  <p className="mt-3 text-slate-600">{s.intro}</p>
                  {s.note && (
                    <p className="mt-4 rounded-lg border-l-4 border-orange bg-muted px-4 py-3 text-sm text-slate-700">
                      {s.note}
                    </p>
                  )}
                </div>
                <div className="card-lift rounded-xl border border-brdr bg-white p-6 lg:col-span-2">
                  <CheckList items={s.items} columns={2} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
