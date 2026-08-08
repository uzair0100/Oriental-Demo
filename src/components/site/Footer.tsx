import { Link } from "@tanstack/react-router";
import { Clock, Facebook, Instagram, MapPin, Phone } from "lucide-react";
import logo from "@/assets/logo.jpg";
import { clinicInfo } from "@/lib/site-data";
import { CTA, inputClass } from "./ui";

const quick = [
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Pricing" },
  { to: "/veterinarians", label: "Veterinarians" },
  { to: "/pharmacy", label: "Pet Pharmacy" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/faqs", label: "FAQs" },
  { to: "/account", label: "My Account" },
  { to: "/book", label: "Book Appointment" },
];

export function Footer() {
  return (
    <footer className="mt-24 bg-secondary px-5 pt-16 pb-28 text-secondary-foreground sm:pb-16">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <img
            src={logo}
              alt="Oriental Pets Clinic logo"
              className="h-12 w-12 rounded-2xl object-cover"
              width={48}
              height={48}
              loading="lazy"
            />
            <span className="display text-xl">Oriental Pets Clinic</span>
          </div>
          <p className="mt-5 flex items-start gap-3 text-sm text-secondary-foreground/75">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {clinicInfo.address}
          </p>
          <a
            href={clinicInfo.phoneHref}
            className="mt-3 flex items-center gap-3 text-sm text-secondary-foreground/75 hover:text-secondary-foreground"
          >
            <Phone className="h-4 w-4 shrink-0" /> {clinicInfo.phone}
          </a>
          <p className="mt-3 flex items-center gap-3 text-sm text-secondary-foreground/75">
            <Clock className="h-4 w-4 shrink-0" /> {clinicInfo.hours}
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={clinicInfo.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-secondary-foreground/10 transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href={clinicInfo.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-secondary-foreground/10 transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-lg">Quick links</h3>
          <div className="mt-5 grid grid-cols-2 gap-2 text-sm">
            {quick.map((q) => (
              <Link
                key={q.to}
                to={q.to}
                className="text-secondary-foreground/75 transition-colors hover:text-primary"
              >
                {q.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg">Pet care notes, monthly</h3>
          <p className="mt-3 text-sm text-secondary-foreground/75">
            Seasonal reminders and simple tips. No spam, ever.
          </p>
          <form
            className="mt-5 flex flex-col gap-3 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              required
              placeholder="you@email.com"
              className={`${inputClass} border-secondary-foreground/20 bg-secondary-foreground/10 text-secondary-foreground placeholder:text-secondary-foreground/50`}
            />
            <CTA type="submit" variant="primary" className="shrink-0">
              Sign up
            </CTA>
          </form>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl border-t border-secondary-foreground/15 pt-6 text-xs text-secondary-foreground/60">
        © {new Date().getFullYear()} Oriental Pets Clinic, Rawalpindi. Made with care for every paw.
      </div>
    </footer>
  );
}

export function MobileBookBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border/60 bg-background/90 px-4 py-3 backdrop-blur-xl sm:hidden">
      <CTA to="/book" variant="primary" className="w-full">
        Book Appointment
      </CTA>
    </div>
  );
}
