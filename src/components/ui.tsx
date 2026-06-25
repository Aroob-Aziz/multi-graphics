import Link from "next/link";
import type { ReactNode } from "react";

// --- Button ---
type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "white";
  external?: boolean;
  className?: string;
};

export function Button({ href, children, variant = "primary", external, className = "" }: ButtonProps) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0";
  const styles: Record<string, string> = {
    primary: "bg-orange text-white shadow-lg shadow-orange/25 hover:bg-orange-dark hover:shadow-xl hover:shadow-orange/30",
    outline: "border-2 border-navy text-navy hover:bg-navy hover:text-white",
    white: "bg-white text-navy shadow-lg shadow-black/5 hover:bg-orange hover:text-white",
  };
  const cls = `${base} ${styles[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

// --- Arrow that nudges on parent hover (use inside <Button>) ---
export function Arrow() {
  return (
    <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
  );
}

// --- Section heading ---
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center,
  light,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className="mb-3 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-orange">
          <span className="h-px w-6 bg-orange" />
          {eyebrow}
        </p>
      )}
      <h2 className={`text-3xl font-extrabold sm:text-4xl ${light ? "text-white" : "text-navy"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed ${light ? "text-slate-300" : "text-slate-600"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

// --- Page hero (inner pages) ---
export function PageHero({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div
        className="animate-glow absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, #e8772e 0, transparent 38%), radial-gradient(circle at 85% 90%, #1b3b63 0, transparent 45%)",
        }}
      />
      <div className="container-x relative py-16 sm:py-24">
        <h1 className="animate-fade-up text-3xl font-extrabold text-white sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p
            className="animate-fade-up mt-4 max-w-2xl text-base leading-relaxed text-slate-300"
            style={{ animationDelay: "120ms" }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

// --- Checklist (bulleted list with check icons) ---
export function CheckList({ items, columns = 1 }: { items: string[]; columns?: 1 | 2 | 3 }) {
  const cols = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3" }[columns];
  return (
    <ul className={`grid gap-x-6 gap-y-3 ${cols}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-slate-700">
          <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-orange/15 text-xs font-bold text-orange">
            ✓
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
