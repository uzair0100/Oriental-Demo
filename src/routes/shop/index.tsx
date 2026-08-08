import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { images, products } from "@/lib/site-data";
import { formatPKR, useCart } from "@/lib/cart";
import { CTA, Card, PageHero, Pill, Reveal } from "@/components/site/ui";

export const Route = createFileRoute("/shop/")({
  head: () => ({
    meta: [
      { title: "Pet Shop — Food, Accessories & Medicine | Oriental Pets Clinic" },
      {
        name: "description",
        content:
          "Vet-picked pet food, accessories, medicine and grooming products, available at Oriental Pets Clinic Rawalpindi.",
      },
      { property: "og:title", content: "Pet Shop — Oriental Pets Clinic" },
      { property: "og:description", content: "Everything we'd give our own pets, in one place." },
    ],
  }),
  component: Shop,
});

const categories = ["All", "Food", "Accessories", "Medicine", "Grooming"] as const;

function Shop() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const { add } = useCart();
  const list = cat === "All" ? products : products.filter((p) => p.category === cat);

  return (
    <>
      <PageHero
        pill="Shop"
        title="Good things for good pets."
        sub="Stocked and checked by our own vets — no mystery brands."
        image={images.shopImg}
      >
        <CTA to="/cart" variant="maroon">
          View cart
        </CTA>
      </PageHero>

      <section className="px-5 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button key={c} onClick={() => setCat(c)} className="transition-transform active:scale-95">
                <Pill tone={cat === c ? "maroon" : "cream"}>{c}</Pill>
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {list.map((p, i) => (
              <Reveal key={p.slug} delay={i * 60}>
                <Card className="flex h-full flex-col p-0">
                  <Link to="/shop/$slug" params={{ slug: p.slug }}>
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      className="aspect-square w-full rounded-t-3xl object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-5">
                    <Pill tone="mint" className="self-start">
                      {p.category}
                    </Pill>
                    <Link to="/shop/$slug" params={{ slug: p.slug }} className="mt-3">
                      <h2 className="text-lg leading-tight">{p.name}</h2>
                    </Link>
                    <p className="mt-2 text-sm font-bold">{formatPKR(p.price)}</p>
                    <button
                      onClick={() => add(p.slug)}
                      className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-all hover:-translate-y-0.5 active:scale-95"
                    >
                      <ShoppingBag className="h-4 w-4" /> Add to cart
                    </button>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
