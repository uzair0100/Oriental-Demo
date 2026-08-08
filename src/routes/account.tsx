import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PawPrint } from "lucide-react";
import { formatPKR } from "@/lib/cart";
import { CTA, Card, Field, PageHero, Pill, Reveal, inputClass } from "@/components/site/ui";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "My Account — Oriental Pets Clinic" },
      {
        name: "description",
        content:
          "Sign in to view your Oriental Pets Clinic appointments, shop orders and saved pet profiles.",
      },
      { property: "og:title", content: "My Account — Oriental Pets Clinic" },
      { property: "og:description", content: "Appointments, orders and pet profiles in one place." },
    ],
  }),
  component: Account,
});

const appointments = [
  { date: "12 Aug 2026", pet: "Simba", service: "Vaccination", status: "Upcoming" },
  { date: "02 Jul 2026", pet: "Simba", service: "General Checkup", status: "Completed" },
  { date: "18 May 2026", pet: "Mishi", service: "Dental Care", status: "Completed" },
];

const orders = [
  { id: "OPC-1042", date: "05 Aug 2026", items: 2, total: 4650 },
  { id: "OPC-0987", date: "21 Jun 2026", items: 1, total: 900 },
];

const pets = [
  { name: "Simba", detail: "Labrador · 3 yrs" },
  { name: "Mishi", detail: "Persian cat · 5 yrs" },
];

function Account() {
  const [signedIn, setSignedIn] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("login");

  if (!signedIn) {
    return (
      <>
        <PageHero pill="My account" title="Welcome back." sub="Your pets, appointments and orders in one place." />
        <section className="px-5 pb-16">
          <Card className="mx-auto max-w-md">
            <div className="flex gap-2">
              {(["login", "signup"] as const).map((m) => (
                <button key={m} onClick={() => setMode(m)} className="active:scale-95">
                  <Pill tone={mode === m ? "maroon" : "cream"}>{m === "login" ? "Log in" : "Sign up"}</Pill>
                </button>
              ))}
            </div>
            <form
              className="mt-7 grid gap-5"
              onSubmit={(e) => {
                e.preventDefault();
                setSignedIn(true);
              }}
            >
              {mode === "signup" ? (
                <Field label="Your name">
                  <input className={inputClass} required placeholder="Full name" />
                </Field>
              ) : null}
              <Field label="Email or phone">
                <input className={inputClass} required placeholder="you@email.com" />
              </Field>
              <Field label="Password">
                <input className={inputClass} required type="password" placeholder="••••••••" />
              </Field>
              <CTA type="submit" variant="maroon" className="w-full">
                {mode === "login" ? "Log in" : "Create account"}
              </CTA>
            </form>
          </Card>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero pill="My account" title="Hello again!" sub="Here's everything we have on file for you.">
        <CTA onClick={() => setSignedIn(false)} variant="outline">
          Log out
        </CTA>
      </PageHero>

      <section className="px-5 pb-16">
        <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <Card className="h-full">
              <h2 className="text-2xl">Appointments</h2>
              <div className="mt-5 grid gap-3">
                {appointments.map((a) => (
                  <div
                    key={a.date}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-border/70 pb-3 last:border-0"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold">
                        {a.service} · {a.pet}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">{a.date}</p>
                    </div>
                    <Pill tone={a.status === "Upcoming" ? "mint" : "cream"}>{a.status}</Pill>
                  </div>
                ))}
              </div>
              <div className="mt-7">
                <CTA to="/book" variant="primary">
                  Book another visit
                </CTA>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={100}>
            <Card className="h-full">
              <h2 className="text-2xl">My pets</h2>
              <div className="mt-5 grid gap-3">
                {pets.map((p) => (
                  <div key={p.name} className="flex items-center gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-accent/60">
                      <PawPrint className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{p.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={160} className="lg:col-span-3">
            <Card>
              <h2 className="text-2xl">Order history</h2>
              <div className="mt-5 grid gap-3">
                {orders.map((o) => (
                  <div
                    key={o.id}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-border/70 pb-3 last:border-0"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold">{o.id}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {o.date} · {o.items} item{o.items > 1 ? "s" : ""}
                      </p>
                    </div>
                    <p className="display text-lg">{formatPKR(o.total)}</p>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>
        </div>
      </section>
    </>
  );
}
