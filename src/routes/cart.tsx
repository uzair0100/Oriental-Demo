import { createFileRoute } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { formatPKR, useCart } from "@/lib/cart";
import { CTA, Card, PageHero } from "@/components/site/ui";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — Oriental Pets Clinic Shop" },
      {
        name: "description",
        content: "Review the pet food, medicine and accessories in your Oriental Pets Clinic cart.",
      },
      { property: "og:title", content: "Your Cart — Oriental Pets Clinic" },
      { property: "og:description", content: "Review your items before checkout." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { lines, total, setQty, remove } = useCart();

  return (
    <>
      <PageHero pill="Cart" title="Your basket." sub="Collect in clinic or have it delivered." />
      <section className="px-5 pb-16">
        <div className="mx-auto max-w-5xl">
          {lines.length === 0 ? (
            <Card className="text-center">
              <h2 className="text-3xl">Nothing here yet.</h2>
              <p className="mt-3 text-muted-foreground">Have a look at the shop — we'll wait.</p>
              <div className="mt-7">
                <CTA to="/shop" variant="maroon">
                  Browse shop
                </CTA>
              </div>
            </Card>
          ) : (
            <>
              <div className="grid gap-4">
                {lines.map((l) => (
                  <Card key={l.slug} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 sm:flex sm:justify-between">
                    <img
                      src={l.product.image}
                      alt={l.product.name}
                      loading="lazy"
                      className="h-20 w-20 shrink-0 rounded-2xl object-cover"
                    />
                    <div className="min-w-0 sm:flex-1 sm:px-5">
                      <h2 className="truncate text-xl">{l.product.name}</h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {formatPKR(l.product.price)}
                      </p>
                    </div>
                    <div className="col-span-2 flex items-center justify-between gap-4 sm:col-auto">
                      <div className="flex items-center gap-2 rounded-full border border-border px-2 py-1">
                        <button
                          aria-label="Decrease"
                          onClick={() => setQty(l.slug, l.qty - 1)}
                          className="grid h-8 w-8 place-items-center rounded-full hover:bg-muted"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-6 text-center text-sm font-bold">{l.qty}</span>
                        <button
                          aria-label="Increase"
                          onClick={() => setQty(l.slug, l.qty + 1)}
                          className="grid h-8 w-8 place-items-center rounded-full hover:bg-muted"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="display text-lg">{formatPKR(l.qty * l.product.price)}</p>
                      <button
                        aria-label="Remove"
                        onClick={() => remove(l.slug)}
                        className="grid h-9 w-9 place-items-center rounded-full text-muted-foreground hover:bg-muted"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-6 rounded-4xl bg-mint p-8 text-mint-foreground shadow-soft">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest">Total</p>
                  <p className="display mt-1 text-4xl">{formatPKR(total)}</p>
                </div>
                <CTA to="/checkout" variant="maroon" className="px-9 py-4 text-base">
                  Checkout
                </CTA>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
