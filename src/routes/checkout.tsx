import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { formatPKR, useCart } from "@/lib/cart";
import { CTA, Card, Field, PageHero, Pill, inputClass } from "@/components/site/ui";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Oriental Pets Clinic Shop" },
      {
        name: "description",
        content: "Complete your pet supplies order from Oriental Pets Clinic, Rawalpindi.",
      },
      { property: "og:title", content: "Checkout — Oriental Pets Clinic" },
      { property: "og:description", content: "Cash on delivery or pay at the clinic counter." },
    ],
  }),
  component: Checkout,
});

function Checkout() {
  const { lines, total, clear } = useCart();
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <section className="px-5 py-24">
        <div className="animate-pop mx-auto max-w-xl rounded-4xl bg-mint p-10 text-center text-mint-foreground shadow-lift">
          <CheckCircle2 className="mx-auto h-14 w-14" />
          <h1 className="mt-6 text-4xl">Order placed!</h1>
          <p className="mt-4 text-mint-foreground/80">
            We'll message you to confirm delivery or pickup. Thank you for shopping with us.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CTA to="/shop" variant="maroon">
              Keep shopping
            </CTA>
            <CTA to="/account" variant="soft">
              View orders
            </CTA>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHero pill="Checkout" title="Almost done." sub="Pay on delivery or at the clinic counter." />
      <section className="px-5 pb-16">
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              clear();
              setDone(true);
            }}
            className="rounded-4xl border border-border/70 bg-card p-6 shadow-soft sm:p-9"
          >
            <Pill tone="primary">Delivery details</Pill>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Full name">
                <input className={inputClass} required placeholder="Your name" />
              </Field>
              <Field label="Phone">
                <input className={inputClass} required type="tel" placeholder="03xx xxxxxxx" />
              </Field>
            </div>
            <div className="mt-5">
              <Field label="Address">
                <input className={inputClass} required placeholder="House, street, area, city" />
              </Field>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Field label="Fulfilment">
                <select className={inputClass} defaultValue="Pickup at clinic">
                  <option>Pickup at clinic</option>
                  <option>Delivery in Rawalpindi / Islamabad</option>
                </select>
              </Field>
              <Field label="Payment">
                <select className={inputClass} defaultValue="Cash on delivery">
                  <option>Cash on delivery</option>
                  <option>Pay at counter</option>
                  <option>Bank transfer</option>
                </select>
              </Field>
            </div>
            <div className="mt-8">
              <CTA type="submit" variant="maroon" className="px-9 py-4 text-base">
                Place order
              </CTA>
            </div>
          </form>

          <Card>
            <h2 className="text-2xl">Order summary</h2>
            <div className="mt-5 grid gap-3">
              {lines.length === 0 ? (
                <p className="text-sm text-muted-foreground">Your cart is empty.</p>
              ) : (
                lines.map((l) => (
                  <div key={l.slug} className="flex items-start justify-between gap-4 text-sm">
                    <span className="min-w-0">
                      {l.product.name} <span className="text-muted-foreground">× {l.qty}</span>
                    </span>
                    <span className="shrink-0 font-bold">{formatPKR(l.qty * l.product.price)}</span>
                  </div>
                ))
              )}
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
              <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Total
              </span>
              <span className="display text-2xl">{formatPKR(total)}</span>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
