import { useReveal } from "@/hooks/use-reveal";

export function About() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div ref={ref} className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <span data-reveal className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-[11px] uppercase tracking-[0.25em] text-primary-glow">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-glow animate-blink" />
            About Concerted Advisor
          </span>
          <h2 data-reveal className="mt-6 font-display text-5xl md:text-7xl leading-[1.05]">
            Engineering <span className="text-gradient">intelligent software</span>
            <br />for modern businesses.
          </h2>
          <p data-reveal className="mt-8 mx-auto max-w-2xl text-muted-foreground">
            We build technology that simplifies complexity and streamlines
            operations—from AI and cloud tools to Label Printing Vendor ERP & QR
            Traceability, connecting purchase orders with verified production,
            packaging and dispatch.
          </p>
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.3fr] items-start">
          <div data-reveal className="relative">
            <div
              className="absolute -inset-4 rounded-3xl blur-2xl opacity-40"
              style={{ background: "var(--gradient-primary)" }}
            />
            <div className="relative rounded-3xl border border-border bg-card p-6">
              <div className="aspect-[4/5] rounded-2xl bg-secondary overflow-hidden relative">
                <div
                  className="absolute inset-0 opacity-60"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 30% 30%, oklch(0.62 0.24 285 / 0.4), transparent 60%), radial-gradient(circle at 70% 80%, oklch(0.72 0.22 290 / 0.3), transparent 60%)",
                  }}
                />
                <div className="absolute inset-0 bg-grid opacity-30" />
                <div className="absolute inset-0 grid place-items-center">
                  <div className="font-mono text-xs text-primary-glow/80 space-y-1 text-left">
                    <div><span className="text-muted-foreground">$</span> deploy --intelligent</div>
                    <div className="text-muted-foreground">→ building workflow…</div>
                    <div className="text-muted-foreground">→ integrating AI…</div>
                    <div className="text-muted-foreground">→ scaling infra…</div>
                    <div className="text-primary-glow">✓ ready for production</div>
                    <div className="animate-blink">▊</div>
                  </div>
                </div>
              </div>
              <div className="mt-4 px-2 flex items-center justify-between text-[11px] uppercase tracking-widest text-muted-foreground">
                <span>Concerted · engineering</span>
                <span>Est. 2016</span>
              </div>
            </div>
          </div>

          <div>
            <span data-reveal className="text-[11px] uppercase tracking-[0.3em] text-primary-glow">
              Our story
            </span>
            <h3 data-reveal className="mt-3 font-display text-3xl md:text-4xl">
              Driven by real business challenges.
            </h3>
            <div className="mt-6 space-y-5 text-muted-foreground leading-relaxed">
              <p data-reveal>
                Concerted Advisor started with a simple frustration: too many
                businesses stuck wrestling with tools that were supposed to make
                their lives easier. Manual data entry, disconnected systems,
                outdated learning platforms — the friction was everywhere, and
                most software companies were building for features instead of
                for people.
              </p>
              <p data-reveal>
                So we set out to build differently. Every product we ship starts
                with a real operational pain point — something we've seen teams
                struggle with firsthand — and we don't stop until the solution
                feels obvious in hindsight.
              </p>
              <p data-reveal>
                That philosophy shaped our five products: <span className="text-foreground font-medium">Label Printing Vendor ERP & QR Traceability</span>,
                connecting company purchase orders from API intake through QR-verified production, packaging and dispatch;{" "}
                <span className="text-foreground font-medium">Cloud Drive</span> for secure team file sharing;{" "}
                <span className="text-foreground font-medium">AI-Powered ERP</span> for connected business operations;{" "}
                <span className="text-foreground font-medium">Moodle LMS Developer</span> for smarter learning; and{" "}
                <span className="text-foreground font-medium">Tally Automation</span> for repetitive finance work.
              </p>
              <p data-reveal>
                We're still small by design — close enough to our clients to
                really understand their problems, and lean enough to move fast
                when we find a solution.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-3xl overflow-hidden border border-border">
          {[
            { k: "2016", v: "Founded" },
            { k: "5", v: "Products" },
            { k: "100%", v: "Designed & developed in-house" },
            { k: "24/7", v: "Client support" },
          ].map((s) => (
            <div key={s.v} className="bg-background/60 backdrop-blur p-6 md:p-8 text-center">
              <div className="font-display text-3xl md:text-5xl">{s.k}</div>
              <div className="mt-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
