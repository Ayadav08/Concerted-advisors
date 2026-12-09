import { useReveal } from "@/hooks/use-reveal";
import { Compass, LineChart, Handshake, Rocket, ShieldCheck, Sparkles } from "lucide-react";

const services = [
  { icon: Rocket, title: "Fundraising Strategy", desc: "From seed to Series B — narrative, deck, targeting and investor process end-to-end." },
  { icon: LineChart, title: "Financial Modeling", desc: "Investor-grade models that hold up in diligence and drive real operating decisions." },
  { icon: Compass, title: "Fractional CFO", desc: "Senior finance leadership on demand, embedded with your team as you scale." },
  { icon: Handshake, title: "M&A Advisory", desc: "Sell-side and buy-side support — valuation, positioning, negotiation and close." },
  { icon: ShieldCheck, title: "Governance & Board", desc: "Cap table hygiene, board packs, and investor updates that build trust quarter after quarter." },
  { icon: Sparkles, title: "Growth Strategy", desc: "Unit economics, pricing and GTM refinement grounded in your numbers, not vibes." },
];

export function Services() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="services" className="relative py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <span data-reveal className="text-xs uppercase tracking-[0.3em] text-primary-glow">
            What we do
          </span>
          <h2 data-reveal className="mt-4 font-display text-5xl md:text-6xl">
            Advisory built for the pace of a startup.
          </h2>
          <p data-reveal className="mt-6 text-lg text-muted-foreground">
            Six focused practices, one integrated team. We plug in where you need
            us most and hand off cleanly when it's time.
          </p>
        </div>

        <div className="mt-16 grid gap-px bg-border rounded-3xl overflow-hidden shadow-soft md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <article
              key={s.title}
              data-reveal
              style={{ transitionDelay: `${i * 80}ms` }}
              className="group relative bg-card p-8 transition-all duration-500 hover:bg-secondary"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-glow to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl text-primary-foreground transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                style={{ background: "var(--gradient-primary)" }}
              >
                <s.icon className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <h3 className="mt-6 font-display text-2xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              <div className="mt-6 flex items-center gap-2 text-xs uppercase tracking-widest text-primary opacity-0 -translate-x-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0">
                Learn more <span>→</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
