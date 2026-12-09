import { useReveal } from "@/hooks/use-reveal";
import { useState } from "react";

export function CTA() {
  const ref = useReveal<HTMLDivElement>();
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="py-32">
      <div ref={ref} className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] p-10 md:p-16 shadow-elegant">
          <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-primary)" }} />
          <div
            className="absolute -top-32 -right-32 h-96 w-96 rounded-full blur-3xl animate-float"
            style={{ background: "oklch(1 0 0 / 0.15)" }}
          />
          <div className="grid gap-12 lg:grid-cols-2 items-center text-primary-foreground">
            <div>
              <span data-reveal className="text-xs uppercase tracking-[0.3em] text-primary-foreground/70">
                Let's talk
              </span>
              <h2 data-reveal className="mt-4 font-display text-5xl md:text-6xl">
                Ready to move in concert?
              </h2>
              <p data-reveal className="mt-6 text-lg text-primary-foreground/80 max-w-md">
                Send a note. We'll respond within one business day with next
                steps and a proposed intro call.
              </p>
              <div data-reveal className="mt-10 space-y-2 text-sm text-primary-foreground/80">
                <div>hello@concertedadvisors.com</div>
                <div>+1 (415) 555 · 0184</div>
              </div>
            </div>

            <form
              data-reveal
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4 rounded-3xl bg-background/10 backdrop-blur-xl border border-primary-foreground/20 p-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  placeholder="Full name"
                  className="rounded-xl bg-background/10 border border-primary-foreground/20 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:border-primary-foreground/60 transition"
                />
                <input
                  required
                  type="email"
                  placeholder="Work email"
                  className="rounded-xl bg-background/10 border border-primary-foreground/20 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:border-primary-foreground/60 transition"
                />
              </div>
              <input
                placeholder="Company"
                className="w-full rounded-xl bg-background/10 border border-primary-foreground/20 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:border-primary-foreground/60 transition"
              />
              <textarea
                required
                rows={4}
                placeholder="What are you working on?"
                className="w-full rounded-xl bg-background/10 border border-primary-foreground/20 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:border-primary-foreground/60 transition resize-none"
              />
              <button
                type="submit"
                className="group w-full rounded-xl bg-background text-foreground px-6 py-3.5 text-sm font-medium hover:bg-background/90 hover:-translate-y-0.5 transition-all duration-300"
              >
                {sent ? "Thanks — we'll be in touch." : "Send message →"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
