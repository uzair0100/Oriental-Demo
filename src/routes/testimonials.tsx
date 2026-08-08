import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { clinicInfo, testimonials } from "@/lib/site-data";
import { CTA, Card, PageHero, Pill, Reveal, Stars } from "@/components/site/ui";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Reviews & Testimonials — Oriental Pets Clinic" },
      {
        name: "description",
        content:
          "What pet parents in Rawalpindi say about Oriental Pets Clinic — gentle handling, honest pricing and care for strays.",
      },
      { property: "og:title", content: "Reviews — Oriental Pets Clinic" },
      { property: "og:description", content: "4.4 stars across 78 Google reviews and counting." },
    ],
  }),
  component: Testimonials,
});

const filters = [0, 5, 4] as const;

function Testimonials() {
  const [rating, setRating] = useState<(typeof filters)[number]>(0);
  const list = rating === 0 ? testimonials : testimonials.filter((t) => t.rating === rating);

  return (
    <>
      <PageHero
        pill={`★ ${clinicInfo.rating} · ${clinicInfo.reviewCount} reviews`}
        title="Kind words from our neighbours."
        sub="Paraphrased from public reviews by real pet parents."
      >
        <CTA to="/book" variant="maroon">
          Book Appointment
        </CTA>
      </PageHero>

      <section className="px-5 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button key={f} onClick={() => setRating(f)} className="active:scale-95">
                <Pill tone={rating === f ? "maroon" : "cream"}>
                  {f === 0 ? "All ratings" : `${f} stars`}
                </Pill>
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((t, i) => (
              <Reveal key={t.name + i} delay={i * 60}>
                <Card className="h-full">
                  <Stars n={t.rating} />
                  <p className="mt-4 text-lg leading-relaxed">“{t.text}”</p>
                  <p className="mt-6 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    {t.name}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
