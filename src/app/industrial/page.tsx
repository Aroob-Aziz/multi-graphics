import type { Metadata } from "next";
import { industrialGroups, industrialEnquiry } from "@/lib/site";
import { PageHero, SectionHeading, CheckList, Button } from "@/components/ui";
import { whatsappLink } from "@/lib/site";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Industrial Safety Signs and Contractor Solutions",
  description:
    "Professional signage, printing, identification and fabrication solutions for contractors, construction projects, factories, warehouses and industrial facilities.",
};

export default function IndustrialPage() {
  return (
    <>
      <PageHero
        title="Industrial Solutions"
        subtitle="Professional signage, printing, identification and fabrication solutions for contractors, construction projects, factories, warehouses and industrial facilities."
      />

      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="Built for the Field"
            title="Printing and Fabrication Solutions for Industrial Projects"
            subtitle="We understand that industrial products must be clear, durable, visible and suitable for their working environment."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {industrialGroups.map((g, i) => (
              <Reveal key={g.title} delay={(i % 2) * 100}>
                <div className="card-lift h-full rounded-xl border border-brdr bg-white p-7">
                  <h3 className="mb-5 text-xl font-bold text-navy">{g.title}</h3>
                  <CheckList items={g.items} columns={2} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Family experience callout */}
      <section className="bg-muted">
        <div className="container-x py-12">
          <div className="rounded-xl border-l-4 border-orange bg-white p-7">
            <p className="text-slate-700">
              Our family has contracting experience associated with major industrial and
              energy-sector projects. This experience helps us understand professional site
              requirements, safety standards, deadlines and the importance of durable materials.
            </p>
            <p className="mt-3 text-sm font-medium text-slate-500">
              Client names and logos are only displayed with formal authorization.
            </p>
          </div>
        </div>
      </section>

      {/* Enquiry checklist */}
      <section className="section bg-navy">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-orange">
              Industrial Project Enquiry
            </p>
            <h2 className="text-3xl font-extrabold text-white">
              For Industrial and Contractor Enquiries
            </h2>
            <p className="mt-4 text-slate-300">
              To prepare an accurate quotation quickly, please share the following with our team.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href="/quote" variant="primary">
                Submit a Project Enquiry
              </Button>
              <Button
                href={whatsappLink("Hello Waseem Multi Graphics, I have an industrial / contractor enquiry.")}
                variant="white"
                external
              >
                💬 Enquire on WhatsApp
              </Button>
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-8">
            <ul className="grid gap-3 sm:grid-cols-2">
              {industrialEnquiry.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-200">
                  <span className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-orange text-xs font-bold text-white">
                    ✓
                  </span>
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
