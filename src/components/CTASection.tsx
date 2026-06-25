import { whatsappLink } from "@/lib/site";
import { Button, Arrow } from "./ui";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div
        className="animate-glow absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 120%, #e8772e 0, transparent 55%)",
        }}
      />
      <div className="container-x relative py-20 text-center">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          Have a Project in Mind?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
          Share your dimensions, design, quantity and reference photographs with us. Our team will
          help you select the most suitable materials and production method.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/quote" variant="primary">
            Get a Free Quotation <Arrow />
          </Button>
          <Button
            href={whatsappLink("Hello Waseem Multi Graphics, I would like to request a quotation.")}
            variant="white"
            external
          >
            💬 Send Details on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
