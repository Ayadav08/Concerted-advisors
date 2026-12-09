import { useReveal } from "@/hooks/use-reveal";

const steps = [
  { n: "01", t: "Discover", d: "We understand your business objectives, identify challenges, and define the most effective path toward achieving measurable results." },
  { n: "02", t: "Design", d: "We design scalable system architecture, intuitive user experiences, and efficient workflows before development begins." },
  { n: "03", t: "Build", d: "We build high-quality software using modern technologies, agile development practices, and continuous collaboration." },
  { n: "04", t: "Deploy", d: "We ensure seamless deployment, comprehensive onboarding, and ongoing support to keep your solution performing at its best." },
];

export function Process() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="process" className="relative py-32 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div ref={ref} className="mx-auto max-w-7xl px-6">
        <span data-reveal className="text-[11px] uppercase tracking-[0.3em] text-primary-glow">
          How we work
        </span>
        <h2 data-reveal className="mt-4 font-display text-5xl md:text-6xl max-w-3xl">
          From Vision to Reality
        </h2>
        <p data-reveal className="mt-4 max-w-2xl text-muted-foreground">
          Every engagement follows a proven methodology that ensures transparency,
          quality, and successful project delivery.
        </p>

        <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4 relative">
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          {steps.map((s, i) => (
            <li
              key={s.n}
              data-reveal
              style={{ transitionDelay: `${i * 120}ms` }}
              className="group relative rounded-3xl border border-border bg-card p-7 hover:-translate-y-2 hover:border-primary/40 hover:shadow-soft transition-all duration-500"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-6xl text-primary/25 group-hover:text-gradient transition-all">
                  {s.n}
                </span>
                <span className="h-2 w-2 rounded-full bg-primary/40 group-hover:bg-primary-glow group-hover:scale-150 transition-all" />
              </div>
              <h3 className="mt-8 font-display text-2xl">{s.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
