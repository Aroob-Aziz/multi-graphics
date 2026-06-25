import { site, whatsappLink } from "@/lib/site";

export default function TopBar() {
  return (
    <div className="hidden bg-navy text-white md:block">
      <div className="container-x flex items-center justify-between py-2 text-xs">
        <p className="font-medium tracking-wide text-slate-200">
          Professional Printing, Signage and Fabrication Services
        </p>
        <div className="flex items-center gap-5">
          <a href={`tel:${site.phones[0].replace(/[^+\d]/g, "")}`} className="hover:text-orange">
            📞 {site.phones[0]}
          </a>
          <a
            href={whatsappLink("Hello Waseem Multi Graphics, I would like to enquire about your services.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange"
          >
            💬 WhatsApp
          </a>
          <a href={`mailto:${site.email}`} className="hover:text-orange">
            ✉️ {site.email}
          </a>
        </div>
      </div>
    </div>
  );
}
