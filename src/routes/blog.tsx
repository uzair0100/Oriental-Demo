import { createFileRoute } from "@tanstack/react-router";
import { blogPosts } from "@/lib/site-data";
import { CTA, Card, PageHero, Pill, Reveal } from "@/components/site/ui";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Pet Care Blog — Oriental Pets Clinic Rawalpindi" },
      {
        name: "description",
        content:
          "Practical pet care tips, seasonal advice and clinic notes from the vets at Oriental Pets Clinic, Rawalpindi.",
      },
      { property: "og:title", content: "Pet Care Blog — Oriental Pets Clinic" },
      { property: "og:description", content: "Short, useful advice from working vets." },
    ],
  }),
  component: Blog,
});

function Blog() {
  return (
    <>
      <PageHero
        pill="Blog"
        title="Small habits, healthier pets."
        sub="Short reads from the exam room — no filler."
      />
      <section className="px-5 pb-16">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 70}>
              <Card className="h-full p-0">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-48 w-full rounded-t-3xl object-cover"
                />
                <div className="p-6">
                  <Pill tone="mint">{p.tag}</Pill>
                  <h2 className="mt-4 text-2xl leading-tight">{p.title}</h2>
                  <p className="mt-3 text-sm text-muted-foreground">{p.excerpt}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <CTA to="/book" variant="maroon">
            Ask us in person
          </CTA>
        </div>
      </section>
    </>
  );
}
