import type { Metadata } from "next";
import { portfolio } from "@/lib/site";
import { PageHero, SectionHeading } from "@/components/ui";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Printing and Fabrication Portfolio",
  description:
    "Selected printing, signage, CNC, metalwork, industrial and creative projects completed by Waseem Multi Graphics.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        title="Our Work"
        subtitle="Explore selected printing, signage, CNC, metalwork, industrial and creative projects completed by Waseem Multi Graphics."
      />

      <section className="section">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {portfolio.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 80}>
                <article className="card-lift group h-full overflow-hidden rounded-xl border border-brdr bg-white">
                  <div className="relative flex h-48 items-center justify-center overflow-hidden bg-linear-to-br from-navy to-navy-light p-6 text-center text-base font-bold text-white/80">
                    <span className="relative z-10">{p.title}</span>
                    <div className="absolute inset-0 bg-orange/0 transition-colors duration-300 group-hover:bg-orange/20" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-navy">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Photo note */}
          <div className="mt-12 rounded-xl border border-dashed border-brdr bg-muted p-6 text-center">
            <p className="text-sm text-slate-600">
              📷 <strong className="text-navy">Add real project photos here.</strong> Replace each
              placeholder with completion, before-and-after and installation photographs. Confidential
              customer information and company logos should not be published without permission.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-muted">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="For Each Project"
            title="What We Recommend Showing"
            subtitle="A consistent format helps customers understand the scope and quality of each completed project."
          />
          <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
            {[
              "Project title", "Type of service", "Customer or industry type", "Project location",
              "Materials used", "Dimensions", "Services provided", "Completion photographs",
              "Before-and-after photographs", "Installation photographs",
            ].map((i) => (
              <span
                key={i}
                className="rounded-full border border-brdr bg-white px-4 py-2 text-sm font-medium text-navy"
              >
                {i}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
