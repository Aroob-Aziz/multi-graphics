"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brdr bg-white/95 backdrop-blur">
      <nav className="container-x flex items-center justify-between py-4">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none" onClick={() => setOpen(false)}>
          <span className="text-lg font-extrabold tracking-tight text-navy sm:text-xl">
            WASEEM <span className="text-orange">MULTI GRAPHICS</span>
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-500">
            {site.brandLine}
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.slice(0, 5).map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    active ? "text-orange" : "text-navy hover:text-orange"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li className="ml-2">
            <Link
              href="/contact"
              className="rounded-md px-3 py-2 text-sm font-medium text-navy hover:text-orange"
            >
              Contact
            </Link>
          </li>
          <li>
            <Link
              href="/quote"
              className="rounded-lg bg-orange px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-dark"
            >
              Request a Quote
            </Link>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-md text-navy lg:hidden"
        >
          <span className="text-2xl">{open ? "✕" : "☰"}</span>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-brdr bg-white lg:hidden">
          <ul className="container-x flex flex-col py-3">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-md px-3 py-3 text-sm font-medium ${
                      active ? "bg-muted text-orange" : "text-navy hover:bg-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
