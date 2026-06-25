import type { Metadata } from "next";
import { PageHero, SectionHeading } from "@/components/ui";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Waseem Multi Graphics is a registered printing, signage, fabrication and creative-services business serving commercial, industrial and individual customers.",
};

const coreValues = [
  { title: "Quality", text: "We aim to deliver durable products with clean printing, accurate fabrication and professional finishing." },
  { title: "Integrity", text: "We communicate honestly about materials, pricing, production requirements and delivery times." },
  { title: "Creativity", text: "We transform customer ideas into practical, attractive and customized products." },
  { title: "Reliability", text: "We take responsibility for completing projects according to approved specifications." },
  { title: "Customer Satisfaction", text: "We listen carefully to customer requirements and provide solutions according to their purpose and budget." },
  { title: "Continuous Improvement", text: "We continue improving our equipment, skills, designs and production processes." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Waseem Multi Graphics"
        subtitle="A registered printing, signage, fabrication and creative-services business providing customized solutions for commercial, industrial and individual customers."
      />

      {/* Intro */}
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Who We Are" title="Complete Project Support, Start to Finish" />
            <div className="mt-6 space-y-4 text-slate-600">
              <p>
                Our services combine creative design, professional printing, screen printing, CNC
                technology, woodwork, metal fabrication, engraving, etching and artistic work.
              </p>
              <p>
                We aim to provide customers with complete project support — from initial concept and
                design development to material selection, production, finishing, delivery and
                installation.
              </p>
            </div>
          </div>
          <div className="rounded-xl border border-brdr bg-muted p-8">
            <h3 className="text-xl font-bold text-navy">Our Business Background</h3>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600">
              <p>
                Waseem Multi Graphics has a family background connected with contracting and
                industrial-sector projects. Through this experience, we understand the importance of
                professional communication, accurate measurements, durable materials, site safety
                and timely project execution.
              </p>
              <p>
                Our objective is to serve small businesses, corporate organizations, contractors and
                industrial clients with the same level of dedication and professionalism.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section bg-navy">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card-lift h-full rounded-xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-sm font-bold uppercase tracking-wider text-orange">Our Mission</h3>
              <p className="mt-4 text-lg leading-relaxed text-white">
                To provide reliable, creative and cost-effective printing, signage and fabrication
                solutions while maintaining high standards of quality, accuracy and customer
                satisfaction.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="card-lift h-full rounded-xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-sm font-bold uppercase tracking-wider text-orange">Our Vision</h3>
              <p className="mt-4 text-lg leading-relaxed text-white">
                To become a trusted and recognized name in printing, signage, CNC work, industrial
                fabrication and customized creative products.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core values */}
      <section className="section">
        <div className="container-x">
          <SectionHeading center eyebrow="What We Stand For" title="Our Core Values" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 90}>
                <div className="card-lift h-full rounded-xl border border-brdr bg-white p-6">
                  <h3 className="text-lg font-bold text-navy">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
