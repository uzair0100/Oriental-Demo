import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Clock, Facebook, Instagram, MapPin, Phone } from "lucide-react";
import { clinicInfo } from "@/lib/site-data";
import { CTA, Card, Field, PageHero, Reveal, inputClass } from "@/components/site/ui";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Location — Oriental Pets Clinic Rawalpindi" },
      {
        name: "description",
        content:
          "Find Oriental Pets Clinic at Ali Plaza, Range Rd, Shalley Valley, Rawalpindi. Call +92 306 0221162 — open daily until 10 PM.",
      },
      { property: "og:title", content: "Contact — Oriental Pets Clinic" },
      { property: "og:description", content: "Address, hours, phone and directions." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHero pill="Contact" title="Come by, or just call." sub={clinicInfo.hours}>
        <CTA href={clinicInfo.phoneHref} variant="maroon">
          <Phone className="h-4 w-4" /> {clinicInfo.phone}
        </CTA>
      </PageHero>

      <section className="px-5 py-12">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <Card className="h-full">
              <h2 className="text-3xl">Where to find us</h2>
              <p className="mt-5 flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {clinicInfo.address}
              </p>
              <p className="mt-3 flex items-center gap-3 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 shrink-0" /> {clinicInfo.hours}
              </p>
              <div className="mt-6 flex gap-3">
                <a
                  href={clinicInfo.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="grid h-11 w-11 place-items-center rounded-full bg-accent text-accent-foreground"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href={clinicInfo.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="grid h-11 w-11 place-items-center rounded-full bg-mint text-mint-foreground"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
              <div className="mt-7 overflow-hidden rounded-3xl">
                <iframe
                  title="Oriental Pets Clinic location map"
                  src="https://www.google.com/maps?q=Ali+Plaza+Range+Road+Shalley+Valley+Rawalpindi&output=embed"
                  className="h-72 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Card>
          </Reveal>

          <Reveal delay={120}>
            <Card className="h-full">
              {sent ? (
                <div className="animate-pop py-10 text-center">
                  <h2 className="text-3xl">Message sent!</h2>
                  <p className="mt-3 text-muted-foreground">We usually reply the same day.</p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
                  <h2 className="text-3xl">Send us a message</h2>
                  <div className="mt-6 grid gap-5">
                    <Field label="Your name">
                      <input className={inputClass} required placeholder="Full name" />
                    </Field>
                    <Field label="Phone or email">
                      <input className={inputClass} required placeholder="How we reach you" />
                    </Field>
                    <Field label="Message">
                      <textarea
                        className={`${inputClass} min-h-32 resize-y`}
                        required
                        placeholder="Tell us what's going on…"
                      />
                    </Field>
                  </div>
                  <div className="mt-7">
                    <CTA type="submit" variant="maroon">
                      Send message
                    </CTA>
                  </div>
                </form>
              )}
            </Card>
          </Reveal>
        </div>
      </section>
    </>
  );
}
