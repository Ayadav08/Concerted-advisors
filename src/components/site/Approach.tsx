import { useReveal } from "@/hooks/use-reveal";
import logo from "@/assets/cc-logo.png.asset.json";

export function Approach() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="approach" className="relative py-32 overflow-hidden">
      <div
        className="absolute inset-0 -z-10 opacity-60"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div ref={ref} className="mx-auto max-w-7xl px-6 grid gap-16 lg:grid-cols-2 items-center">
        <div className="relative aspect-square max-w-md w-full mx-auto">
          <div className="absolute inset-0 rounded-full bg-primary/5 animate-float" />
          <div
            className="absolute inset-4 rounded-full"
            style={{ background: "var(--gradient-silver)" }}
          />
          <img
            src={logo.url}
            alt=""
            aria-hidden
            className="absolute inset-8 h-[calc(100%-4rem)] w-[calc(100%-4rem)] object-contain animate-spin-slow"
          />
        </div>
        <div>
          <span data-reveal className="text-xs uppercase tracking-[0.3em] text-primary-glow">
            Our approach
          </span>
          <h2 data-reveal className="mt-4 font-display text-5xl md:text-6xl">
            Concerted, not scattered.
          </h2>
          <p data-reveal className="mt-6 text-lg text-muted-foreground">
            The best startup outcomes happen when strategy, capital and
            operations move together. We work as an extension of your leadership
            team — aligned on outcomes, not billable hours.
          </p>
          <ul className="mt-10 space-y-6">
            {[
              { k: "01", t: "Founder-first", d: "Your context, your pace. We adapt to your stage, sector and cap-table reality." },
              { k: "02", t: "Operator DNA", d: "Advisors who've built and exited companies — not slide-deck strategists." },
              { k: "03", t: "Aligned incentives", d: "Flexible engagement models that mix retainer, equity and success fees." },
            ].map((p, i) => (
              <li key={p.k} data-reveal style={{ transitionDelay: `${i * 100}ms` }} className="group flex gap-6">
                <span className="font-display text-3xl text-primary-glow/60 transition-colors group-hover:text-primary-glow">
                  {p.k}
                </span>
                <div>
                  <h3 className="font-display text-xl">{p.t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
