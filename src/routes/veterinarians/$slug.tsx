import { createFileRoute, notFound } from "@tanstack/react-router";
import { Check } from "lucide-react";
import vetPhoto from "@/assets/vet.png.asset.json";
import { vets, type Vet } from "@/lib/site-data";
import { CTA, Card, Pill, Reveal, Stars } from "@/components/site/ui";

export const Route = createFileRoute("/veterinarians/$slug")({
  loader: ({ params }) => {
    const vet = vets.find((v) => v.slug === params.slug);
    if (!vet) throw notFound();
    return { vet };
  },
  head: ({ loaderData }) => {
    const name = loaderData?.vet.name ?? "Veterinarian";
    return {
      meta: [
        { title: `${name} — Oriental Pets Clinic` },
        {
          name: "description",
          content: `${name}, ${loaderData?.vet.role ?? "veterinarian"} at Oriental Pets Clinic Rawalpindi. Specialties, bio and patient reviews.`,
        },
        { property: "og:title", content: `${name} — Oriental Pets Clinic` },
        { property: "og:description", content: loaderData?.vet.bio.slice(0, 150) ?? "" },
      ],
    };
  },
  component: VetProfile,
});

function VetProfile() {
  const { vet } = Route.useLoaderData() as { vet: Vet };

  return (
    <>
      <section className="bg-cream px-5 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div className="animate-pop overflow-hidden rounded-4xl bg-accent/40 shadow-lift">
            <img
              src={vetPhoto.url}
              alt={vet.name}
              className="h-80 w-full object-cover object-top"
            />
          </div>
          <div className="animate-fade-up">
            <Pill tone="primary">{vet.role}</Pill>
            <h1 className="mt-5 text-5xl sm:text-6xl">{vet.name}</h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">{vet.bio}</p>
            <div className="mt-7 flex flex-wrap gap-2">
              {vet.specialties.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-2 rounded-full bg-mint px-4 py-2 text-xs font-bold uppercase tracking-widest text-mint-foreground"
                >
                  <Check className="h-3.5 w-3.5" /> {s}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <CTA to="/book" variant="maroon">
                Book with {vet.name}
              </CTA>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl">What patients' families say</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {vet.reviews.map((r, i) => (
              <Reveal key={r.name} delay={i * 90}>
                <Card>
                  <Stars n={5} />
                  <p className="mt-4 text-lg">“{r.text}”</p>
                  <p className="mt-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    {r.name}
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
