export function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero pt-40 pb-24 md:pt-48 md:pb-32">
      <div className="absolute inset-0 -z-10 bg-grid opacity-40" />
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/4 h-[500px] w-[500px] rounded-full bg-primary/25 blur-3xl animate-float" />
        <div
          className="absolute -bottom-40 right-1/4 h-[600px] w-[600px] rounded-full blur-3xl animate-float"
          style={{ background: "var(--gradient-primary)", opacity: 0.18, animationDelay: "3s" }}
        />
      </div>

      <div className="mx-auto max-w-5xl px-6 text-center">
        <div className="animate-reveal flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-primary-glow">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-glow animate-blink" />
            Building intelligent software for modern businesses
          </span>
        </div>

        <h1 className="mt-8 font-display text-5xl leading-[1.02] md:text-7xl lg:text-[6rem] animate-reveal">
          Where <span className="text-gradient">technology</span>
          <br />meets purpose
        </h1>

        <p className="mt-8 mx-auto max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed animate-reveal" style={{ animationDelay: "150ms" }}>
          Concerted Advisor builds intelligent software solutions that streamline
          operations, automate complex workflows, enhance digital learning, and
          simplify cloud infrastructure — helping businesses operate faster,
          smarter, and more efficiently.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4 animate-reveal" style={{ animationDelay: "300ms" }}>
          <a
            href="#solutions"
            className="group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-elegant hover:shadow-glow hover:-translate-y-0.5 transition-all duration-500"
            style={{ background: "var(--gradient-primary)" }}
          >
            Explore our solutions
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-3 rounded-full border border-border bg-card/50 backdrop-blur px-7 py-3.5 text-sm font-medium hover:bg-secondary transition-all duration-300"
          >
            Who we are
          </a>
        </div>

      </div>

      {/* stats strip */}
      <div className="mt-20 mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-3 gap-px bg-border rounded-3xl overflow-hidden border border-border">
          {[
            { k: "3+", v: "Flagship products" },
            { k: "100%", v: "Built in-house" },
            { k: "100%", v: "Scale potential" },
          ].map((s) => (
            <div key={s.v} className="bg-background/60 backdrop-blur p-6 md:p-8 text-center">
              <div className="font-display text-3xl md:text-5xl">{s.k}</div>
              <div className="mt-2 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{s.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* marquee */}
      <div className="mt-16 overflow-hidden border-y border-border py-5">
        <div className="flex gap-16 animate-marquee whitespace-nowrap">
          {[...Array(2)].flatMap((_, r) =>
            [
              "Moodle LMS", "Cloud Drive", "Tally Automation", "AI Integration",
              "Cloud Infrastructure", "Workflow Automation", "Custom Software", "System Integration",
            ].map((t) => (
              <span key={`${r}-${t}`} className="text-sm uppercase tracking-[0.3em] text-muted-foreground/60">
                · {t}
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  );
}
