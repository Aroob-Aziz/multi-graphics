import {
  specialities,
  allServices,
  whyChooseUs,
  process,
  industries,
  portfolio,
  testimonials,
  whatsappLink,
} from "@/lib/site";
import { Button, Arrow, SectionHeading, CheckList } from "@/components/ui";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";

const stats = [
  { end: 20, suffix: "+", label: "Services Offered" },
  { end: 14, suffix: "+", label: "Industries Served" },
  { end: 100, suffix: "%", label: "Customized Orders" },
  { end: 7, suffix: " Days", label: "Open Every Week" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy">
        <div
          className="animate-glow absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(circle at 12% 12%, #e8772e 0, transparent 30%), radial-gradient(circle at 85% 85%, #1b3b63 0, transparent 45%)",
          }}
        />
        {/* subtle grid texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="container-x relative grid items-center gap-12 py-20 lg:grid-cols-5 lg:py-28">
          <div className="lg:col-span-3">
            <p className="animate-fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-orange/40 bg-navy/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange shadow-lg shadow-black/20 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-orange" />
              </span>
              Creative Printing • Precision Fabrication
            </p>
            <h1 className="animate-fade-up text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl" style={{ animationDelay: "80ms" }}>
              Professional Printing,{" "}
              <span className="text-gradient">Signage &amp; Fabrication</span> Solutions
            </h1>
            <p className="animate-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-slate-300" style={{ animationDelay: "160ms" }}>
              Complete printing, signage, CNC woodwork, metal fabrication, etching, reflective
              signage and customized creative solutions — for businesses, contractors, industries,
              institutions, events and individuals.
            </p>
            <p className="animate-fade-up mt-3 text-base font-medium text-orange" style={{ animationDelay: "220ms" }}>
              From design to fabrication — complete solutions under one roof.
            </p>
            <div className="animate-fade-up mt-8 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: "300ms" }}>
              <Button href="/quote" variant="primary">
                Request a Free Quote <Arrow />
              </Button>
              <Button href="/services" variant="white">
                Explore Our Services
              </Button>
              <Button
                href={whatsappLink("Hello Waseem Multi Graphics, I would like to enquire about your services.")}
                variant="outline"
                external
                className="border-white/40 text-white hover:bg-white hover:text-navy"
              >
                💬 Chat on WhatsApp
              </Button>
            </div>
          </div>

          {/* Quick card */}
          <div className="lg:col-span-2">
            <div className="animate-float animate-fade-up rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur" style={{ animationDelay: "360ms" }}>
              <h3 className="text-lg font-bold text-white">Complete Solutions Under One Roof</h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-200">
                {["Designing & Printing", "Signage & Lettering", "CNC & Metal Fabrication", "Etching & Engraving", "Installation Support"].map((i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-orange text-xs font-bold text-white">
                      ✓
                    </span>
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="border-b border-brdr bg-white">
        <div className="container-x grid grid-cols-2 gap-6 py-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-extrabold text-navy sm:text-4xl">
                <Counter end={s.end} suffix={s.suffix} />
              </div>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500 sm:text-sm">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Welcome */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Welcome"
              title="Welcome to Waseem Multi Graphics"
              subtitle="A registered printing, signage, fabrication and creative-services business dedicated to delivering customized and professional solutions."
            />
          </Reveal>
          <div className="mt-6 grid gap-6 text-slate-600 lg:grid-cols-2">
            <Reveal delay={80}>
              <p>
                We specialize in Panaflex printing, screen printing, sculpture and artwork,
                customized shields, corrugated lettering, etching, reflective signage, CNC woodwork,
                metalwork, T-shirt printing, mug printing, business stationery and commercial
                signboards.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <p>
                Our family background in contracting and industrial-sector work allows us to
                understand the requirements of commercial, construction, energy and industrial
                clients. We focus on quality, safety, accuracy, professional finishing and timely
                project completion.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Specialities */}
      <section className="section bg-muted">
        <div className="container-x">
          <Reveal>
            <SectionHeading center eyebrow="What We Do" title="Our Main Specialities" />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {specialities.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 90}>
                <div className="card-lift h-full rounded-xl border border-brdr bg-white p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange/10 text-2xl">
                    {s.icon}
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-navy">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Button href="/services" variant="outline">
              View All Services <Arrow />
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Complete services list */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="One-Stop Shop"
              title="Complete Services Under One Roof"
              subtitle="You don’t need to contact different suppliers for design, printing and fabrication. We handle it all."
            />
            <div className="mt-8">
              <Button href="/quote" variant="primary">
                Get a Free Quotation <Arrow />
              </Button>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-xl border border-brdr bg-muted p-8">
              <CheckList items={allServices} columns={2} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section bg-navy">
        <div className="container-x">
          <Reveal>
            <SectionHeading light eyebrow="Why Choose Us" title="Why Choose Waseem Multi Graphics?" />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((w, i) => (
              <Reveal key={w.title} delay={(i % 4) * 80}>
                <div className="card-lift h-full rounded-xl border border-white/10 bg-white/5 p-6">
                  <h3 className="text-base font-bold text-orange">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <SectionHeading center eyebrow="How It Works" title="Our Working Process" />
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={(i % 3) * 90}>
                <div className="card-lift relative h-full rounded-xl border border-brdr bg-white p-6 pt-7">
                  <span className="absolute -top-4 left-6 flex h-9 w-9 items-center justify-center rounded-full bg-orange text-sm font-bold text-white shadow-lg shadow-orange/30">
                    {p.step}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-navy">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured work */}
      <section className="section bg-muted">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              center
              eyebrow="Portfolio"
              title="Featured Work"
              subtitle="Explore some of our printing, signage, CNC, fabrication and creative projects."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {portfolio.slice(0, 6).map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 90}>
                <div className="card-lift group h-full overflow-hidden rounded-xl border border-brdr bg-white">
                  <div className="relative flex h-40 items-center justify-center overflow-hidden bg-linear-to-br from-navy to-navy-light text-sm font-semibold text-white/70">
                    <span className="relative z-10">{p.title}</span>
                    <div className="absolute inset-0 bg-orange/0 transition-colors duration-300 group-hover:bg-orange/20" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-navy">{p.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Button href="/portfolio" variant="outline">
              View Our Complete Portfolio <Arrow />
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Industries */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <SectionHeading center eyebrow="Who We Serve" title="Industries We Serve" />
          </Reveal>
          <Reveal className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
            {industries.map((i) => (
              <span
                key={i}
                className="rounded-full border border-brdr bg-muted px-4 py-2 text-sm font-medium text-navy transition-colors hover:border-orange hover:bg-orange hover:text-white"
              >
                {i}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-muted">
        <div className="container-x">
          <Reveal>
            <SectionHeading center eyebrow="Testimonials" title="What Our Customers Say" />
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.author} delay={(i % 3) * 100}>
                <figure className="card-lift h-full rounded-xl border border-brdr bg-white p-6">
                  <div className="text-4xl leading-none text-orange">&ldquo;</div>
                  <blockquote className="-mt-2 text-sm leading-relaxed text-slate-700">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-4 text-sm font-bold text-navy">{t.author}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
