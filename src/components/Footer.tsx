import Link from "next/link";
import { nav, site } from "@/lib/site";

const mainServices = [
  "Panaflex Printing", "Screen Printing", "Corrugated Lettering", "Reflective Signage",
  "Etching and Engraving", "Customized Shields", "CNC Woodwork", "Metal Fabrication",
];

export default function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <h3 className="text-lg font-extrabold text-white">
            WASEEM <span className="text-orange">MULTI GRAPHICS</span>
          </h3>
          <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">{site.brandLine}</p>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Customized printing, signage, CNC woodwork, metal fabrication, etching, reflective
            signage, shields, commercial branding and artistic solutions.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-orange">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Main services */}
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Main Services</h4>
          <ul className="space-y-2 text-sm">
            {mainServices.map((s) => (
              <li key={s}>
                <Link href="/services" className="hover:text-orange">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li>
              📞{" "}
              {site.phones.map((p, i) => (
                <span key={p}>
                  <a href={`tel:${p.replace(/[^+\d]/g, "")}`} className="hover:text-orange">
                    {p}
                  </a>
                  {i < site.phones.length - 1 ? ", " : ""}
                </span>
              ))}
            </li>
            <li>
              ✉️{" "}
              <a href={`mailto:${site.email}`} className="hover:text-orange">
                {site.email}
              </a>
            </li>
            <li>📍 {site.address}</li>
            <li>🕘 {site.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 {site.registeredName}. All Rights Reserved.</p>
          <p>
            Waseem Multi Graphics is the public brand name of the registered business{" "}
            {site.registeredName}.
          </p>
        </div>
      </div>
    </footer>
  );
}
