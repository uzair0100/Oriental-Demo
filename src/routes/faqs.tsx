import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { clinicInfo, faqs } from "@/lib/site-data";
import { CTA, PageHero, Reveal } from "@/components/site/ui";

export const Route = createFileRoute("/faqs")({
  head: () => ({
    meta: [
      { title: "FAQs — Oriental Pets Clinic Rawalpindi" },
      {
        name: "description",
        content:
          "Answers about appointments, pricing, printed bills, emergency hours and stray animal care at Oriental Pets Clinic.",
      },
      { property: "og:title", content: "FAQs — Oriental Pets Clinic" },
      { property: "og:description", content: "The questions pet parents ask us most." },
    ],
  }),
  component: Faqs,
});

function Faqs() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <PageHero
        pill="FAQs"
        title="Good questions, short answers."
        sub="Still unsure? Call us — we'd rather talk it through."
      >
        <CTA href={clinicInfo.phoneHref} variant="maroon">
          {clinicInfo.phone}
        </CTA>
      </PageHero>

      <section className="px-5 pb-16">
        <div className="mx-auto grid max-w-3xl gap-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 60}>
                <div className="overflow-hidden rounded-3xl border border-border/70 bg-card shadow-soft">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-5 text-left"
                  >
                    <span className="display text-xl">{f.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <p className="overflow-hidden px-6 pb-6 text-sm text-muted-foreground">{f.a}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
