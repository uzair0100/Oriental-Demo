import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Pill({
  children,
  tone = "cream",
  className,
}: {
  children: ReactNode;
  tone?: "cream" | "primary" | "accent" | "mint" | "maroon";
  className?: string;
}) {
  const tones = {
    cream: "bg-card text-foreground border border-border",
    primary: "bg-primary text-primary-foreground",
    accent: "bg-accent text-accent-foreground",
    mint: "bg-mint text-mint-foreground",
    maroon: "bg-secondary text-secondary-foreground",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function CTA({
  to,
  href,
  children,
  variant = "primary",
  className,
  onClick,
  type,
}: {
  to?: string;
  href?: string;
  children: ReactNode;
  variant?: "primary" | "maroon" | "outline" | "soft";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const variants = {
    primary:
      "bg-primary text-primary-foreground shadow-soft hover:shadow-lift hover:-translate-y-0.5",
    maroon:
      "bg-secondary text-secondary-foreground shadow-soft hover:shadow-lift hover:-translate-y-0.5",
    outline:
      "border-2 border-secondary/25 text-foreground hover:border-secondary/60 hover:-translate-y-0.5",
    soft: "bg-card text-foreground shadow-soft hover:-translate-y-0.5",
  } as const;
  const base = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold transition-all duration-300 active:scale-[0.98]",
    variants[variant],
    className,
  );
  if (to) return <Link to={to} className={base}>{children}</Link>;
  if (href)
    return (
      <a href={href} className={base} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {children}
      </a>
    );
  return (
    <button type={type ?? "button"} onClick={onClick} className={base}>
      {children}
    </button>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", visible && "is-visible", className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  pill,
  title,
  sub,
  align = "left",
}: {
  pill?: string;
  title: string;
  sub?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {pill ? <Pill tone="mint">{pill}</Pill> : null}
      <h2 className="mt-5 text-4xl sm:text-5xl">{title}</h2>
      {sub ? <p className="mt-4 text-base text-muted-foreground">{sub}</p> : null}
    </div>
  );
}

export function PageHero({
  pill,
  title,
  sub,
  image,
  children,
}: {
  pill?: string;
  title: string;
  sub?: string;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-cream px-5 pt-14 pb-16 sm:pt-20 sm:pb-20">
      <div className="pointer-events-none absolute -top-28 -right-24 h-72 w-72 rounded-full bg-accent/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-mint/50 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div className="animate-fade-up">
          {pill ? <Pill tone="primary">{pill}</Pill> : null}
          <h1 className="mt-5 text-5xl sm:text-6xl">{title}</h1>
          {sub ? <p className="mt-5 max-w-lg text-lg text-muted-foreground">{sub}</p> : null}
          {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
        </div>
        {image ? (
          <div className="animate-pop overflow-hidden rounded-4xl shadow-lift">
            <img src={image} alt={title} loading="lazy" className="h-64 w-full object-cover sm:h-80" />
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-border/70 bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Stars({ n = 5 }: { n?: number }) {
  return (
    <span className="text-sm tracking-widest text-primary" aria-label={`${n} out of 5 stars`}>
      {"★".repeat(n)}
      <span className="text-border">{"★".repeat(5 - n)}</span>
    </span>
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}

export const inputClass =
  "w-full rounded-2xl border border-input bg-card px-5 py-3.5 text-sm outline-none transition-shadow placeholder:text-muted-foreground/70 focus:ring-2 focus:ring-ring";
