import { createFileRoute } from "@tanstack/react-router";
import { Heart, HandHeart, Users } from "lucide-react";
import { clinicInfo, images } from "@/lib/site-data";
import { CTA, Card, PageHero, Reveal, SectionHeading } from "@/components/site/ui";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Oriental Pets Clinic — Rawalpindi Vets" },
      {
        name: "description",
        content:
          "Our story, our mission and our team: compassionate, affordable veterinary care for pets and community strays in Rawalpindi.",
      },
      { property: "og:title", content: "About Oriental Pets Clinic" },
      {
        property: "og:description",
        content: "A neighbourhood clinic built on patience, honesty and affordable care.",
      },
    ],
  }),
  component: About,
});

const values = [
  {
    icon: Heart,
    title: "Gentle first",
    text: "Slow hands, quiet rooms, and time to let a scared animal settle before we start.",
  },
  {
    icon: HandHeart,
    title: "Honest money",
    text: "Prices shared upfront, printed receipts, and flexibility when a family is short.",
  },
  {
    icon: Users,
    title: "Community care",
    text: "Strays and rescues treated at reduced cost, every week of the year.",
  },
];

function About() {
  return (
    <>
      <PageHero
        pill="Our story"
        title="Built for pets, and the people who worry about them."
        sub="Oriental Pets Clinic opened on Range Road with one simple idea: veterinary care should feel calm, kind and understandable."
        image={images.clinic}
      >
        <CTA to="/book" variant="maroon">
          Book Appointment
        </CTA>
        <CTA to="/veterinarians" variant="outline">
          Meet the vets
        </CTA>
      </PageHero>

      <section className="px-5 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <Reveal>
            <SectionHeading
              pill="Mission"
              title="Compassionate care that families can actually afford."
              sub="We keep our fees close to the ground and never let cost decide whether an animal gets treated. Rescues, strays and first-time pet parents are all welcome here."
            />
          </Reveal>
          <Reveal delay={120}>
            <div className="overflow-hidden rounded-4xl shadow-lift">
              <img
                src={images.strays}
                alt="A stray cat receiving care"
                loading="lazy"
                width={1000}
                height={1000}
                className="h-80 w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-10">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 90}>
              <Card className="h-full">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/25">
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-2xl">{v.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{v.text}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading pill="Inside the clinic" title="Bright rooms, calm corners." align="center" />
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {[images.clinic, images.cat, images.puppy].map((src, i) => (
              <Reveal key={i} delay={i * 90}>
                <img
                  src={src}
                  alt="Oriental Pets Clinic interior"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-8">
        <Reveal className="mx-auto max-w-6xl">
          <div className="warm-band rounded-4xl px-8 py-14 text-center text-secondary-foreground shadow-lift">
            <h2 className="text-4xl sm:text-5xl">Come say hello.</h2>
            <p className="mt-4 text-secondary-foreground/75">{clinicInfo.hours}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <CTA to="/contact" variant="primary">
                Find us
              </CTA>
              <CTA href={clinicInfo.phoneHref} variant="soft">
                {clinicInfo.phone}
              </CTA>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
