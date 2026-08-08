import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { clinicInfo, images, pharmacyItems, specialtyServices } from "@/lib/site-data";
import { formatPKR } from "@/lib/cart";
import { CTA, Card, PageHero, Pill, Reveal, inputClass } from "@/components/site/ui";

export const Route = createFileRoute("/pharmacy")({
  head: () => ({
    meta: [
      { title: "Pet Pharmacy & Diagnostics — Oriental Pets Clinic" },
      {
        name: "description",
        content:
          "Prescription and over-the-counter pet medicines, lab diagnostics and DNA testing at Oriental Pets Clinic, Rawalpindi.",
      },
      { property: "og:title", content: "Pet Pharmacy — Oriental Pets Clinic" },
      {
        property: "og:description",
        content: "Medicines, refills, lab work and DNA testing under one roof.",
      },
    ],
  }),
  component: Pharmacy,
});

const filters = ["All", "Prescription", "Over the counter"] as const;

function Pharmacy() {
  const [q, setQ] = useState("");
  const [type, setType] = useState<(typeof filters)[number]>("All");

  const list = pharmacyItems.filter(
    (i) =>
      (type === "All" || i.type === type) &&
      (i.name.toLowerCase().includes(q.toLowerCase()) ||
        i.use.toLowerCase().includes(q.toLowerCase())),
  );

  return (
    <>
      <PageHero
        pill="Pet pharmacy"
        title="Medicine, without the runaround."
        sub="Stocked in-clinic, dispensed by a vet, explained before you leave."
        image={images.clinic}
      >
        <CTA href={clinicInfo.phoneHref} variant="maroon">
          Call for a refill
        </CTA>
      </PageHero>

      <section className="px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search medicine or symptom…"
                className={`${inputClass} pl-11`}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button key={f} onClick={() => setType(f)} className="active:scale-95">
                  <Pill tone={type === f ? "maroon" : "cream"}>{f}</Pill>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-3">
            {list.map((item, i) => (
              <Reveal key={item.name} delay={i * 50}>
                <Card className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
                  <div className="min-w-0">
                    <h2 className="truncate text-xl">{item.name}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">{item.use}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <Pill tone={item.type === "Prescription" ? "accent" : "mint"}>{item.type}</Pill>
                    <p className="display mt-2 text-lg">{formatPKR(item.price)}</p>
                  </div>
                </Card>
              </Reveal>
            ))}
            {list.length === 0 ? (
              <p className="py-10 text-center text-muted-foreground">
                Nothing matched. Call us — we can usually source it.
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section className="px-5 py-12">
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-3">
          {specialtyServices.map((s, i) => (
            <Reveal key={s.title} delay={i * 90}>
              <Card className="h-full">
                <h3 className="text-2xl leading-tight">{s.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{s.note}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
