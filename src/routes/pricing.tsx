import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { pricing } from "@/lib/site-data";
import { CTA, Card, PageHero, Pill, Reveal } from "@/components/site/ui";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Transparent Pricing — Oriental Pets Clinic Rawalpindi" },
      {
        name: "description",
        content:
          "Clear, upfront veterinary prices for consultations, vaccination, surgery, dental and grooming at Oriental Pets Clinic, Rawalpindi.",
      },
      { property: "og:title", content: "Transparent Pricing — Oriental Pets Clinic" },
      { property: "og:description", content: "Know the cost before you walk in. Printed receipts, always." },
    ],
  }),
  component: Pricing,
});

function Pricing() {
  return (
    <>
      <PageHero
        pill="Pricing"
        title="Know the cost before you walk in."
        sub="Standard fees listed below. Anything beyond a routine visit gets a written estimate first — and every visit ends with a printed, itemised receipt."
      >
        <CTA to="/book" variant="maroon">
          Book Appointment
        </CTA>
      </PageHero>

      <section className="px-5 py-12">
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
          {pricing.map((group, i) => (
            <Reveal key={group.group} delay={i * 80}>
              <Card className="h-full">
                <Pill tone="mint">{group.group}</Pill>
                <div className="mt-6 grid gap-4">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 border-b border-border/70 pb-3 last:border-0"
                    >
                      <span className="text-sm">{item.name}</span>
                      <span className="display shrink-0 text-lg">{item.price}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-5 py-12">
        <Reveal className="mx-auto max-w-5xl">
          <div className="rounded-4xl bg-accent/60 p-8 shadow-soft sm:p-10">
            <h2 className="text-3xl sm:text-4xl">Our billing promise</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Estimate before any procedure",
                "Printed, itemised receipts",
                "No charge for a 7-day follow-up",
                "Reduced rates for rescues and strays",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2 text-sm font-semibold">
                  <Check className="h-4 w-4 shrink-0" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>
    </>
  );
}
