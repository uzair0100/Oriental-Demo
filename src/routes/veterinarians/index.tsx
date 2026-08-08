import { createFileRoute, Link } from "@tanstack/react-router";
import vetPhoto from "@/assets/vet.png.asset.json";
import { vets } from "@/lib/site-data";
import { CTA, Card, PageHero, Pill, Reveal } from "@/components/site/ui";

export const Route = createFileRoute("/veterinarians/")({
  head: () => ({
    meta: [
      { title: "Our Veterinarians — Oriental Pets Clinic" },
      {
        name: "description",
        content:
          "Meet the vets at Oriental Pets Clinic, Rawalpindi — led by Dr. Zohaib, known for gentle handling and honest advice.",
      },
      { property: "og:title", content: "Our Veterinarians — Oriental Pets Clinic" },
      { property: "og:description", content: "The people behind the care your pet gets." },
    ],
  }),
  component: Veterinarians,
});

function Veterinarians() {
  return (
    <>
      <PageHero
        pill="The team"
        title="Hands your pet can trust."
        sub="A small team that remembers your pet's name — and its quirks."
        image={vetPhoto.url}
      >
        <CTA to="/book" variant="maroon">
          Book Appointment
        </CTA>
      </PageHero>

      <section className="px-5 py-16">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {vets.map((v, i) => (
            <Reveal key={v.slug} delay={i * 90}>
              <Card className="h-full p-0">
                <img
                  src={vetPhoto.url}
                  alt={v.name}
                  loading="lazy"
                  className="h-64 w-full rounded-t-3xl bg-accent/40 object-cover object-top"
                />
                <div className="p-6">
                  <Pill tone="mint">{v.role}</Pill>
                  <h2 className="mt-4 text-3xl">{v.name}</h2>
                  <p className="mt-3 text-sm text-muted-foreground">{v.specialties.join(" · ")}</p>
                  <div className="mt-6">
                    <Link
                      to="/veterinarians/$slug"
                      params={{ slug: v.slug }}
                      className="text-sm font-bold underline decoration-primary decoration-2 underline-offset-4"
                    >
                      View profile
                    </Link>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
