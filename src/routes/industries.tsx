import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ChatWidget } from "@/components/site/ChatWidget";
import { useReveal } from "@/hooks/use-reveal";
import {
  GraduationCap,
  Landmark,
  Factory,
  ShoppingBag,
  HeartPulse,
  Building2,
} from "lucide-react";

const industries = [
  {
    icon: GraduationCap,
    name: "Education",
    desc: "Schools, coaching institutes and universities deploying AI-enriched Moodle experiences.",
    outcomes: ["+38% course completion", "24/7 AI tutoring", "Multilingual delivery"],
  },
  {
    icon: Landmark,
    name: "Finance & Accounting",
    desc: "CA firms and finance teams automating Tally, GST reconciliation and MIS reporting.",
    outcomes: ["-90% manual entry", "Real-time GST match", "AI query assistant"],
  },
  {
    icon: Factory,
    name: "Manufacturing",
    desc: "Label printers and manufacturers use Label Printing Vendor ERP & QR Traceability to move company purchase orders from API intake through QR-verified production, packaging, warehouse movement and dispatch.",
    outcomes: ["API purchase-order intake", "QR-to-carton traceability", "Verified printing through dispatch"],
  },
  {
    icon: ShoppingBag,
    name: "Retail & D2C",
    desc: "Consumer goods and retail teams trace products, batches and cartons through Label Printing Vendor ERP & QR Traceability, alongside POS, invoicing and inventory integrations.",
    outcomes: ["QR-tracked batches and cartons", "Auto-reconciled sales", "Vendor ledger match"],
  },
  {
    icon: HeartPulse,
    name: "Healthcare",
    desc: "Secure document platforms for hospitals and clinics with strict access control.",
    outcomes: ["Role-based access", "HTTPS + audit logs", "Auto-scaling storage"],
  },
  {
    icon: Building2,
    name: "Enterprise IT",
    desc: "Custom internal tools, AI copilots and secure collaboration on AWS.",
    outcomes: ["Private-cloud drive", "SSO integration", "24/7 uptime"],
  },
];

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries we serve — Concerted Advisor" },
      {
        name: "description",
        content:
          "Label-printing ERP and QR traceability, AI-powered LMS, secure cloud file management and Tally automation for education, finance, manufacturing, retail, healthcare and enterprise IT.",
      },
      { property: "og:title", content: "Industries — Concerted Advisor" },
      {
        property: "og:description",
        content: "Purpose-built software, including label-printing ERP and QR traceability, for education, finance, manufacturing, retail, healthcare and enterprise IT.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/industries" }],
  }),
  component: IndustriesPage,
});

function IndustriesPage() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main ref={ref} className="pt-32">
        <section className="mx-auto max-w-7xl px-6 py-20">
          <span data-reveal className="text-[11px] uppercase tracking-[0.3em] text-primary-glow">
            Industries
          </span>
          <h1 data-reveal className="mt-4 font-display text-5xl md:text-7xl max-w-4xl">
            Six industries. One intelligent software partner.
          </h1>
          <p data-reveal className="mt-6 max-w-2xl text-muted-foreground text-base md:text-lg">
            From AI-powered learning and business operations to Label Printing
            Vendor ERP & QR Traceability, we fit software to your workflow—
            connecting purchase orders with QR-tracked production, packaging
            and dispatch.
          </p>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-24 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((it, i) => (
            <article
              key={it.name}
              data-reveal
              style={{ transitionDelay: `${i * 70}ms` }}
              className="group rounded-3xl border border-border bg-card p-7 hover:-translate-y-1 hover:border-primary/40 hover:shadow-elegant transition-all duration-500"
            >
              <div
                className="h-12 w-12 rounded-2xl grid place-items-center text-primary-foreground group-hover:scale-110 transition"
                style={{ background: "var(--gradient-primary)" }}
              >
                <it.icon className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <h3 className="mt-5 font-display text-2xl">{it.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
              <ul className="mt-5 space-y-2">
                {it.outcomes.map((o) => (
                  <li key={o} className="flex gap-2 text-xs text-muted-foreground">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary-glow" />
                    {o}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-24">
          <div
            data-reveal
            className="rounded-3xl border border-border bg-card p-10 md:p-14 text-center"
          >
            <h2 className="font-display text-3xl md:text-5xl">Don't see your industry?</h2>
            <p className="mt-4 max-w-xl mx-auto text-muted-foreground">
              We've shipped custom software across dozens of niches since 2016.
              Tell us your workflow — we'll tell you how to automate it.
            </p>
            <Link
              to="/"
              hash="contact"
              className="mt-8 inline-flex rounded-full px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft hover:shadow-glow transition"
              style={{ background: "var(--gradient-primary)" }}
            >
              Talk to our team →
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
