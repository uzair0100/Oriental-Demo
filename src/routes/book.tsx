import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { clinicInfo, services } from "@/lib/site-data";
import { CTA, Field, PageHero, Pill, inputClass } from "@/components/site/ui";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book an Appointment — Oriental Pets Clinic" },
      {
        name: "description",
        content:
          "Book a vet appointment at Oriental Pets Clinic Rawalpindi in under a minute. Pick a service, date and time that suits you.",
      },
      { property: "og:title", content: "Book an Appointment — Oriental Pets Clinic" },
      { property: "og:description", content: "Quick, simple booking for checkups and emergencies." },
    ],
  }),
  component: Book,
});

function Book() {
  const [done, setDone] = useState(false);
  const [name, setName] = useState("");

  if (done) {
    return (
      <section className="px-5 py-24">
        <div className="animate-pop mx-auto max-w-xl rounded-4xl bg-mint p-10 text-center text-mint-foreground shadow-lift">
          <CheckCircle2 className="mx-auto h-14 w-14" />
          <h1 className="mt-6 text-4xl">You're on the list{name ? `, ${name}` : ""}!</h1>
          <p className="mt-4 text-mint-foreground/80">
            We'll call {clinicInfo.phone ? "you" : ""} shortly to confirm the exact slot. If it's
            urgent, ring us on {clinicInfo.phone}.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CTA to="/" variant="maroon">
              Back home
            </CTA>
            <CTA href={clinicInfo.phoneHref} variant="soft">
              Call the clinic
            </CTA>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHero
        pill="Booking"
        title="Let's get your pet seen."
        sub="One short form. We confirm by phone, usually within the hour."
      />
      <section className="px-5 pb-16">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
          className="mx-auto max-w-3xl rounded-4xl border border-border/70 bg-card p-6 shadow-soft sm:p-10"
        >
          <Pill tone="primary">Step 1 · Your pet</Pill>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="Pet type">
              <select className={inputClass} required defaultValue="Dog">
                <option>Dog</option>
                <option>Cat</option>
                <option>Bird</option>
                <option>Rabbit</option>
                <option>Other</option>
              </select>
            </Field>
            <Field label="Pet name">
              <input className={inputClass} placeholder="Simba" />
            </Field>
          </div>

          <div className="mt-10">
            <Pill tone="accent">Step 2 · You</Pill>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="Owner name">
              <input
                className={inputClass}
                required
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Field>
            <Field label="Phone number">
              <input className={inputClass} required type="tel" placeholder="03xx xxxxxxx" />
            </Field>
          </div>

          <div className="mt-10">
            <Pill tone="mint">Step 3 · Visit</Pill>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="Service needed">
              <select className={inputClass} required defaultValue={services[0]?.title}>
                {services.map((s) => (
                  <option key={s.slug}>{s.title}</option>
                ))}
              </select>
            </Field>
            <Field label="Preferred date">
              <input className={inputClass} required type="date" />
            </Field>
            <Field label="Preferred time">
              <input className={inputClass} required type="time" />
            </Field>
            <Field label="Preferred vet">
              <select className={inputClass} defaultValue="No preference">
                <option>No preference</option>
                <option>Dr. Zohaib</option>
                <option>Dr. Sana</option>
                <option>Dr. Usman</option>
              </select>
            </Field>
          </div>
          <div className="mt-5">
            <Field label="Notes">
              <textarea
                className={`${inputClass} min-h-28 resize-y`}
                placeholder="Symptoms, past treatment, anything we should know…"
              />
            </Field>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <CTA type="submit" variant="maroon" className="px-9 py-4 text-base">
              Confirm booking
            </CTA>
            <p className="text-xs text-muted-foreground">
              No payment needed now. {clinicInfo.hours}
            </p>
          </div>
        </form>
      </section>
    </>
  );
}
