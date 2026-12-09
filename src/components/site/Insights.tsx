import { useReveal } from "@/hooks/use-reveal";

const posts = [
  { tag: "Fundraising", t: "The 2026 seed round playbook", d: "What's changed in narrative, metrics and diligence expectations this cycle.", read: "8 min" },
  { tag: "Finance", t: "Building a model investors trust", d: "The five assumptions VCs stress-test first — and how to defend them.", read: "6 min" },
  { tag: "Operations", t: "When to hire your first finance leader", d: "A framework for stage, complexity and cost trade-offs.", read: "5 min" },
];

export function Insights() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="insights" className="py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span data-reveal className="text-xs uppercase tracking-[0.3em] text-primary-glow">Insights</span>
            <h2 data-reveal className="mt-4 font-display text-5xl md:text-6xl max-w-xl">
              Field notes from the front line.
            </h2>
          </div>
          <a data-reveal href="#" className="text-sm text-primary hover:underline underline-offset-4">
            All writing →
          </a>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {posts.map((p, i) => (
            <article
              key={p.t}
              data-reveal
              style={{ transitionDelay: `${i * 100}ms` }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border">
                <div
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                  style={{ background: "var(--gradient-primary)" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
                <div className="absolute top-5 left-5 rounded-full bg-background/90 backdrop-blur px-3 py-1 text-xs uppercase tracking-widest">
                  {p.tag}
                </div>
                <div className="absolute bottom-5 right-5 text-xs text-primary-foreground/80">
                  {p.read} read
                </div>
              </div>
              <h3 className="mt-5 font-display text-2xl group-hover:text-primary-glow transition-colors">
                {p.t}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
