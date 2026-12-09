import { useReveal } from "@/hooks/use-reveal";
import { Lightbulb, Users, Award, TrendingUp } from "lucide-react";

const values = [
  { icon: Lightbulb, t: "Innovation with Purpose", d: "We embrace emerging technologies to create practical solutions that solve real business challenges and generate meaningful outcomes." },
  { icon: Users, t: "Client-Centric Partnership", d: "Every project is built around collaboration, transparency, and a genuine commitment to helping our clients succeed beyond deployment." },
  { icon: Award, t: "Excellence in Execution", d: "We combine modern engineering practices with attention to detail to deliver secure, scalable, and high-performing software solutions." },
  { icon: TrendingUp, t: "Continuous Improvement", d: "Technology evolves rapidly, and so do we. We continuously refine our products to ensure they remain reliable, efficient, and ready for the future." },
];

export function Values() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="values" className="relative py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div ref={ref} className="mx-auto max-w-7xl px-6">
        <span data-reveal className="text-[11px] uppercase tracking-[0.3em] text-primary-glow">
          What drives us
        </span>
        <h2 data-reveal className="mt-4 font-display text-5xl md:text-6xl">
          Our values
        </h2>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <div
              key={v.t}
              data-reveal
              style={{ transitionDelay: `${i * 100}ms` }}
              className="group relative rounded-3xl border border-border bg-card p-7 hover:-translate-y-2 hover:border-primary/40 transition-all duration-500"
            >
              <div
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-primary-foreground transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                style={{ background: "var(--gradient-primary)" }}
              >
                <v.icon className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <h3 className="mt-6 font-display text-xl">{v.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
