import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { products, type Product } from "@/lib/site-data";
import { formatPKR, useCart } from "@/lib/cart";
import { CTA, Pill } from "@/components/site/ui";

export const Route = createFileRoute("/shop/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    return {
      meta: [
        { title: `${p?.name ?? "Product"} — Oriental Pets Clinic Shop` },
        { name: "description", content: p?.description ?? "Pet product from Oriental Pets Clinic." },
        { property: "og:title", content: `${p?.name ?? "Product"} — Oriental Pets Clinic` },
        { property: "og:description", content: p?.description ?? "" },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData() as { product: Product };
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <section className="px-5 py-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div className="animate-pop overflow-hidden rounded-4xl shadow-lift">
          <img src={product.image} alt={product.name} className="aspect-square w-full object-cover" />
        </div>
        <div className="animate-fade-up">
          <Pill tone="mint">{product.category}</Pill>
          <h1 className="mt-5 text-4xl sm:text-5xl">{product.name}</h1>
          <p className="mt-5 text-lg text-muted-foreground">{product.description}</p>
          <p className="display mt-8 text-4xl">{formatPKR(product.price)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CTA
              variant="maroon"
              onClick={() => {
                add(product.slug);
                setAdded(true);
              }}
            >
              {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
              {added ? "Added to cart" : "Add to cart"}
            </CTA>
            <CTA to="/cart" variant="outline">
              Go to cart
            </CTA>
          </div>
          <ul className="mt-10 grid gap-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" /> Collect in clinic or same-city delivery
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" /> Vet advice included, just ask
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
