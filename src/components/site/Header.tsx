import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, Phone, X, ShoppingBag } from "lucide-react";
import logo from "@/assets/logo.jpg";
import { clinicInfo } from "@/lib/site-data";
import { CTA } from "./ui";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/shop", label: "Shop" },
  { to: "/veterinarians", label: "Vets" },
];


export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-5 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <img
            src={logo}
            alt="Oriental Pets Clinic logo"
            className="h-11 w-11 shrink-0 rounded-2xl object-cover"
            width={44}
            height={44}
          />
          <span className="display truncate text-lg leading-tight sm:text-xl">
            Oriental Pets Clinic
          </span>
        </Link>

        <nav className="hidden items-center justify-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "bg-muted text-foreground" }}
              className="rounded-full px-3.5 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2">
          <a
            href={clinicInfo.phoneHref}
            aria-label={`Call ${clinicInfo.phone}`}
            title={clinicInfo.phone}
            className="hidden h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:-translate-y-0.5 md:inline-flex"
          >
            <Phone className="h-4 w-4" strokeWidth={2.2} />
          </a>

          <Link
            to="/cart"
            aria-label="Cart"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted sm:inline-flex"
          >
            <ShoppingBag className="h-4 w-4" />
          </Link>
          <CTA to="/book" variant="primary" className="hidden px-5 py-2.5 sm:inline-flex">
            Book Appointment
          </CTA>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="animate-fade-up border-t border-border/60 bg-background px-5 py-4 lg:hidden">
          <nav className="grid gap-1">
            {[...nav, { to: "/services", label: "Services" }, { to: "/blog", label: "Blog" }, { to: "/contact", label: "Contact" }, { to: "/pricing", label: "Pricing" }, { to: "/pharmacy", label: "Pet Pharmacy" }, { to: "/testimonials", label: "Testimonials" }, { to: "/faqs", label: "FAQs" }, { to: "/account", label: "My Account" }].map(
              (item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <a
            href={clinicInfo.phoneHref}
            className="mt-3 flex items-center gap-2 rounded-2xl bg-mint px-4 py-3 text-sm font-bold text-mint-foreground"
          >
            <Phone className="h-4 w-4" /> {clinicInfo.phone}
          </a>
        </div>
      ) : null}
    </header>
  );
}
