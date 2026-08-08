import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Clock,
  Heart,
  Instagram,
  Scissors,
  Siren,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
  ArrowRight,
  PawPrint,
  ShieldCheck,
  BadgeCheck,
  Activity,
  HeartPulse,
} from "lucide-react";
import vetPhoto from "@/assets/vet.png.asset.json";
import {
  blogPosts,
  clinicInfo,
  images,
  services,
  testimonials,
  trustItems,
} from "@/lib/site-data";
import { CTA, Card, Pill, Reveal, SectionHeading, Stars } from "@/components/site/ui";
import { Typewriter } from "@/components/site/Typewriter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Oriental Pets Clinic — Compassionate Vet Care, Rawalpindi" },
      {
        name: "description",
        content:
          "Gentle, affordable veterinary care in Rawalpindi. Checkups, vaccination, surgery, grooming, dental and emergency care. Open daily until 10 PM.",
      },
      { property: "og:title", content: "Oriental Pets Clinic — Compassionate Vet Care" },
      {
        property: "og:description",
        content: "Warm, honest care for every paw in Rawalpindi. Book an appointment today.",
      },
    ],
  }),
  component: Home,
});

const serviceIcons: Record<string, typeof Heart> = {
  stethoscope: Stethoscope,
  syringe: Syringe,
  scissors: Scissors,
  sparkles: Sparkles,
  smile: Smile,
  siren: Siren,
};

const trustIcons: Record<string, typeof Heart> = {
  award: BadgeCheck,
  wallet: ShieldCheck,
  siren: Activity,
  heart: HeartPulse,
};

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-cream px-5 pt-10 pb-20 sm:pt-16">
        <div className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-accent/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-16 h-80 w-80 rounded-full bg-mint/50 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-fade-up">
            <div className="flex flex-wrap gap-2">
              <Pill tone="primary">Happy</Pill>
              <Pill tone="accent">Moments</Pill>
              <Pill tone="cream">
                ★ {clinicInfo.rating} · {clinicInfo.reviewCount} Google Reviews
              </Pill>
            </div>
            <h1 className="mt-7 text-5xl leading-[0.98] sm:text-6xl lg:text-7xl">
              Caring for your
              <br />
              pets like{" "}
              <span className="text-secondary">
                family
                <PawPrint
                  className="ml-1 inline-block h-[0.5em] w-[0.5em] align-baseline text-primary"
                  strokeWidth={2}
                  aria-hidden
                />
              </span>
            </h1>
            <p className="mt-6 min-h-[3.5rem] max-w-md text-lg text-muted-foreground">
              <Typewriter
                phrases={[
                  "A calm clinic in Rawalpindi where pets are treated gently.",
                  "Honest pricing, explained before we begin.",
                  "Open every day until 10 PM for your pet.",
                ]}
              />
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <CTA to="/book" variant="maroon" className="px-9 py-4 text-base">
                Book Appointment
              </CTA>
              <a
                href={clinicInfo.phoneHref}
                className="text-sm font-bold underline decoration-primary decoration-2 underline-offset-4"
              >
                {clinicInfo.phone}
              </a>
            </div>
          </div>

          <div className="relative animate-pop">
            <div className="overflow-hidden rounded-[3rem] shadow-lift">
              <img
                src={images.heroDog}
                alt="A happy golden retriever at Oriental Pets Clinic"
                width={1408}
                height={1600}
                className="h-[26rem] w-full object-cover sm:h-[34rem]"
              />
            </div>
            <div className="animate-float absolute -bottom-6 -left-4 rounded-3xl bg-card px-6 py-4 shadow-lift sm:-left-8">
              <p className="display text-3xl">10 PM</p>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Open every day
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="px-5 py-14">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item, i) => {
            const Icon = trustIcons[item.icon] ?? Heart;
            return (
              <Reveal key={item.label} delay={i * 90}>
                <Card className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10">
                    <Icon className="h-5 w-5 text-secondary" strokeWidth={1.6} />
                  </span>
                  <span className="display text-lg leading-tight">{item.label}</span>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="px-5 py-14">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-4xl shadow-lift">
              <img
                src={images.clinic}
                alt="Inside Oriental Pets Clinic"
                loading="lazy"
                width={1400}
                height={1000}
                className="h-80 w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading
              pill="Our clinic"
              title="A small clinic with a big soft spot."
              sub="We're a neighbourhood practice on Range Road, treating pets and community strays with the same patience. No rushing, no jargon, no surprise charges."
            />
            <div className="mt-7">
              <CTA to="/about" variant="outline">
                More about us <ArrowRight className="h-4 w-4" />
              </CTA>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="px-5 py-14">
        <div className="mx-auto max-w-6xl">
          <SectionHeading pill="Services" title="Everything your pet needs, under one roof." align="center" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = serviceIcons[s.icon] ?? Heart;
              return (
                <Reveal key={s.slug} delay={i * 70}>
                  <Link to="/services" className="block h-full">
                    <Card className="h-full">
                      <span className="grid h-12 w-12 place-items-center rounded-xl border border-primary/30 bg-primary/10">
                        <Icon className="h-5 w-5 text-secondary" strokeWidth={1.6} />
                      </span>
                      <h3 className="mt-6 text-2xl">{s.title}</h3>
                      <p className="mt-3 flex items-center gap-2 text-sm font-bold text-muted-foreground">
                        View details <ArrowRight className="h-4 w-4" />
                      </p>
                    </Card>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* MEET THE VET */}
      <section className="px-5 py-14">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-4xl bg-accent/60 p-6 shadow-soft sm:p-10">
          <div className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <div className="overflow-hidden rounded-4xl bg-card">
                <img
                  src={vetPhoto.url}
                  alt="Dr. Zohaib holding a small dog"
                  loading="lazy"
                  className="h-72 w-full object-cover object-top"
                />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <Pill tone="maroon">Meet the vet</Pill>
              <h2 className="mt-5 text-4xl sm:text-5xl">Dr. Zohaib</h2>
              <p className="mt-4 max-w-lg text-lg text-accent-foreground/80">
                Known across Shalley Valley for being gentle with frightened animals, patient with
                worried owners, and generous when money is tight.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <CTA to="/veterinarians" variant="maroon">
                  Meet the team
                </CTA>
                <CTA to="/book" variant="soft">
                  Book with Dr. Zohaib
                </CTA>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="overflow-hidden py-14">
        <div className="px-5">
          <SectionHeading pill="Kind words" title="Pet parents say it best." align="center" />
        </div>
        <div className="mt-12 flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {[...testimonials.slice(0, 5), ...testimonials.slice(0, 5)].map((t, i) => (
            <div
              key={i}
              className="w-[19rem] shrink-0 rounded-3xl border border-border/70 bg-card p-6 shadow-soft"
            >
              <Stars n={t.rating} />
              <p className="mt-4 text-base leading-relaxed">“{t.text}”</p>
              <p className="mt-5 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                {t.name}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center px-5">
          <CTA to="/testimonials" variant="outline">
            Read all reviews
          </CTA>
        </div>
      </section>

      {/* ALWAYS HERE */}
      <section className="px-5 py-14">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-3">
          <Reveal className="sm:col-span-2">
            <div className="h-full rounded-4xl bg-mint p-8 text-mint-foreground shadow-soft sm:p-10">
              <Pill tone="cream">
                <Clock className="h-3.5 w-3.5" /> Always here for you
              </Pill>
              <h2 className="mt-6 text-4xl sm:text-5xl">Open every single day, until 10 PM.</h2>
              <p className="mt-4 max-w-lg text-base text-mint-foreground/80">
                Evenings, weekends, public holidays — if something feels wrong with your pet, call
                us. Someone will pick up.
              </p>
              <div className="mt-8">
                <CTA href={clinicInfo.phoneHref} variant="maroon">
                  Call {clinicInfo.phone}
                </CTA>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="h-full overflow-hidden rounded-4xl shadow-soft">
              <img
                src={images.cat}
                alt="A cheerful kitten"
                loading="lazy"
                width={900}
                height={900}
                className="h-full min-h-64 w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* COMMUNITY & STRAYS */}
      <section className="px-5 py-14">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <Reveal>
            <SectionHeading
              pill="Community & strays"
              title="The street cats get care too."
              sub="Neighbours bring us injured and sick strays every week. We treat them at reduced cost — because a scared animal on Range Road deserves the same hands as a pedigree pup."
            />
            <div className="mt-7">
              <CTA to="/about" variant="outline">
                How we help
              </CTA>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="overflow-hidden rounded-4xl shadow-lift">
              <img
                src={images.strays}
                alt="A stray cat being cared for"
                loading="lazy"
                width={1000}
                height={1000}
                className="h-80 w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SHOP TEASER */}
      <section className="px-5 py-14">
        <Reveal className="mx-auto max-w-6xl">
          <div className="grid items-center gap-8 overflow-hidden rounded-4xl bg-card p-6 shadow-soft sm:grid-cols-[1.1fr_0.9fr] sm:p-10">
            <div>
              <Pill tone="primary">Pet pharmacy & shop</Pill>
              <h2 className="mt-5 text-4xl">Food, medicine and treats — vet-picked.</h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                Skip the guesswork at the aisle. Everything we stock is what we'd give our own pets.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <CTA to="/shop" variant="primary">
                  Browse shop
                </CTA>
                <CTA to="/pharmacy" variant="outline">
                  Pet pharmacy
                </CTA>
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl">
              <img
                src={images.shopImg}
                alt="Pet care products"
                loading="lazy"
                width={1200}
                height={800}
                className="h-60 w-full object-cover"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* BLOG TEASER */}
      <section className="px-5 py-14">
        <div className="mx-auto max-w-6xl">
          <SectionHeading pill="From the blog" title="Simple advice, no lectures." />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {blogPosts.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 90}>
                <Link to="/blog">
                  <Card className="h-full p-0">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="h-44 w-full rounded-t-3xl object-cover"
                    />
                    <div className="p-6">
                      <Pill tone="mint">{p.tag}</Pill>
                      <h3 className="mt-4 text-xl leading-tight">{p.title}</h3>
                    </div>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="px-5 py-14">
        <div className="mx-auto max-w-6xl">
          <SectionHeading pill="@orientalpetclinic" title="Tails from the clinic." align="center" />
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[images.puppy, images.cat, images.heroDog, images.strays].map((src, i) => (
              <Reveal key={i} delay={i * 80}>
                <a
                  href={clinicInfo.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative block overflow-hidden rounded-3xl"
                >
                  <img
                    src={src}
                    alt="Instagram post from Oriental Pets Clinic"
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 grid place-items-center bg-secondary/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Instagram className="h-7 w-7 text-secondary-foreground" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-14">
        <Reveal className="mx-auto max-w-6xl">
          <div className="warm-band rounded-4xl px-8 py-16 text-center text-secondary-foreground shadow-lift sm:px-16">
            <h2 className="mx-auto max-w-2xl text-4xl sm:text-6xl">
              Ready to give your pet the care they deserve?
            </h2>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <CTA to="/book" variant="primary" className="px-9 py-4 text-base">
                Book Appointment
              </CTA>
              <CTA to="/pricing" variant="soft">
                See our prices
              </CTA>
            </div>
            <p className="mt-8 text-sm text-secondary-foreground/70">
              Dr. Zohaib and team · {clinicInfo.hours}
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
