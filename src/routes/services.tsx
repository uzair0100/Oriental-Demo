import { createFileRoute } from "@tanstack/react-router";
import { Check, Scissors, Siren, Smile, Sparkles, Stethoscope, Syringe, Heart } from "lucide-react";
import { images, services } from "@/lib/site-data";
import { CTA, Card, PageHero, Pill, Reveal } from "@/components/site/ui";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Veterinary Services — Oriental Pets Clinic Rawalpindi" },
      {
        name: "description",
        content:
          "Checkups, vaccination, surgery, grooming, dental care and emergency support for cats and dogs in Rawalpindi.",
      },
      { property: "og:title", content: "Veterinary Services — Oriental Pets Clinic" },
      {
        property: "og:description",
        content: "Six core services, clear expectations, honest pricing.",
      },
    ],
  }),
  component: Services,
});

const icons: Record<string, typeof Heart> = {
  stethoscope: Stethoscope,
  syringe: Syringe,
  scissors: Scissors,
  sparkles: Sparkles,
  smile: Smile,
  siren: Siren,
};

function Services() {
  return (
    <>
      <PageHero
        pill="Services"
        title="Care for every stage, every season."
        sub="Short visits, clear explanations, and a plan you leave with in writing."
        image={images.puppy}
      >
        <CTA to="/book" variant="maroon">
          Book Appointment
        </CTA>
        <CTA to="/pricing" variant="outline">
          View pricing
        </CTA>
      </PageHero>

      <section className="px-5 py-16">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2">
          {services.map((s, i) => {
            const Icon = icons[s.icon] ?? Heart;
            return (
              <Reveal key={s.slug} delay={i * 80}>
                <Card className="h-full">
                  <span className="grid h-16 w-16 place-items-center rounded-3xl bg-mint">
                    <Icon className="h-7 w-7 text-mint-foreground" />
                  </span>
                  <h2 className="mt-6 text-3xl">{s.title}</h2>
                  <p className="mt-3 text-sm text-muted-foreground">{s.blurb}</p>
                  <p className="mt-6 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    What to expect
                  </p>
                  <ul className="mt-3 grid gap-2">
                    {s.expect.map((e) => (
                      <li key={e} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 shrink-0 text-primary" /> {e}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7">
                    <CTA to="/book" variant="primary">
                      Book {s.title}
                    </CTA>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="px-5 pb-8">
        <Reveal className="mx-auto max-w-6xl">
          <div className="rounded-4xl bg-accent/60 px-8 py-14 text-center shadow-soft">
            <Pill tone="maroon">Not sure what you need?</Pill>
            <h2 className="mt-6 text-4xl sm:text-5xl">Tell us the symptoms, we'll guide you.</h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <CTA to="/contact" variant="maroon">
                Ask a question
              </CTA>
              <CTA to="/faqs" variant="soft">
                Read FAQs
              </CTA>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
