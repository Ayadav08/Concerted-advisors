import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ChatWidget } from "@/components/site/ChatWidget";
import { ApplicationDialog } from "@/components/site/ApplicationDialog";

import { useReveal } from "@/hooks/use-reveal";
import {
  Briefcase,
  Sparkles,
  Rocket,
  Users,
  Heart,
  Code2,
  Cloud,
  Brain,
  MapPin,
  Clock,
} from "lucide-react";

const roles = [
  {
    title: "Senior Full-Stack Engineer",
    icon: Code2,
    location: "Noida / Remote",
    type: "Full-time",
    tags: ["React", "Node.js", "TypeScript", "PostgreSQL"],
    desc: "Ship product across our LMS, Cloud Drive and Tally Automation lines. You own features end-to-end.",
  },
  {
    title: "AI / ML Engineer",
    icon: Brain,
    location: "Remote (India)",
    type: "Full-time",
    tags: ["LLMs", "RAG", "Python", "OCR"],
    desc: "Build the AI layer for our Moodle tutor, Tally OCR pipeline and conversational analytics.",
  },
  {
    title: "Moodle / LMS Developer",
    icon: Sparkles,
    location: "Noida",
    type: "Full-time",
    tags: ["PHP", "Moodle", "Plugins"],
    desc: "Craft custom Moodle themes, plugins and integrations for schools and universities.",
  },
  {
    title: "Cloud / DevOps Engineer",
    icon: Cloud,
    location: "Remote",
    type: "Full-time",
    tags: ["AWS", "Terraform", "Kubernetes"],
    desc: "Design secure, auto-scaling infrastructure powering Cloud Drive and customer deployments.",
  },
  {
    title: "Product Designer",
    icon: Heart,
    location: "Noida / Hybrid",
    type: "Full-time",
    tags: ["Figma", "UX", "Design Systems"],
    desc: "Turn complex enterprise workflows into calm, delightful product experiences.",
  },
  {
    title: "Customer Success Lead",
    icon: Users,
    location: "Noida",
    type: "Full-time",
    tags: ["SaaS", "Onboarding", "B2B"],
    desc: "Onboard schools and finance teams. Turn every customer into a long-term partner.",
  },
];

const perks = [
  { icon: Rocket, title: "Ownership from day one", desc: "Small teams, big scope, real impact on shipped product." },
  { icon: Brain, title: "Learn with AI", desc: "Budget for courses, conferences and AI tooling of your choice." },
  { icon: Heart, title: "Health & wellness", desc: "Comprehensive medical cover for you and your family." },
  { icon: Clock, title: "Flexible hours", desc: "We care about outcomes. Work when you're at your best." },
  { icon: MapPin, title: "Remote-friendly", desc: "Hybrid HQ in Noida; fully remote roles across India." },
  { icon: Sparkles, title: "Founder access", desc: "Weekly all-hands. Every voice shapes the roadmap." },
];

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Concerted Advisor" },
      {
        name: "description",
        content:
          "Join Concerted Advisor. Build AI-powered LMS, secure cloud infrastructure and intelligent accounting automation. Open roles across engineering, AI, design and success.",
      },
      { property: "og:title", content: "Careers — Concerted Advisor" },
      {
        property: "og:description",
        content: "Open roles across engineering, AI, design and customer success.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
  component: CareersPage,
});

function CareersPage() {
  const ref = useReveal<HTMLDivElement>();
  const [openRole, setOpenRole] = useState<string | null>(null);
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main ref={ref} className="pt-32">

        {/* Hero */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <span data-reveal className="text-[11px] uppercase tracking-[0.3em] text-primary-glow">
            Careers · We're hiring
          </span>
          <h1 data-reveal className="mt-4 font-display text-5xl md:text-7xl max-w-4xl">
            Build software that moves industries forward.
          </h1>
          <p data-reveal className="mt-6 max-w-2xl text-base md:text-lg text-muted-foreground">
            We're a small, senior team shipping AI-powered products used by
            schools, finance teams and enterprises. If you want ownership,
            craft and real customer impact — come build with us.
          </p>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <a
              href="#roles"
              className="rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-soft hover:shadow-glow transition"
              style={{ background: "var(--gradient-primary)" }}
            >
              See open roles →
            </a>
            <Link
              to="/"
              hash="contact"
              className="rounded-full border border-border px-5 py-2.5 text-sm text-muted-foreground hover:text-foreground transition"
            >
              Not seeing a fit? Say hi
            </Link>
          </div>
        </section>

        {/* Perks */}
        <section className="mx-auto max-w-7xl px-6 py-20 border-t border-border">
          <div data-reveal className="max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.3em] text-primary-glow">
              Life at Concerted
            </span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">Why you'll like it here</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {perks.map((p, i) => (
              <div
                key={p.title}
                data-reveal
                style={{ transitionDelay: `${i * 80}ms` }}
                className="rounded-3xl border border-border bg-card p-6 hover:border-primary/40 transition"
              >
                <div
                  className="h-11 w-11 rounded-2xl grid place-items-center text-primary-foreground"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  <p.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="mt-4 font-display text-xl">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Roles */}
        <section id="roles" className="mx-auto max-w-7xl px-6 py-20 border-t border-border">
          <div data-reveal className="max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.3em] text-primary-glow">
              Open roles
            </span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">Come build with us</h2>
            <p className="mt-4 text-muted-foreground">
              Click <span className="text-foreground">Apply</span> on any role and send us your details. We'll review your profile and reach out from{" "}
              <a href="mailto:info@concertedadvisor.com" className="text-primary-glow underline">
                info@concertedadvisor.com
              </a>
              .
            </p>
          </div>

          <div className="mt-12 grid gap-4">
            {roles.map((r, i) => (
              <article
                key={r.title}
                data-reveal
                style={{ transitionDelay: `${i * 60}ms` }}
                className="group grid gap-4 md:grid-cols-[auto_1fr_auto] items-start md:items-center rounded-3xl border border-border bg-card p-6 hover:border-primary/40 hover:shadow-elegant transition"
              >
                <div
                  className="h-12 w-12 rounded-2xl grid place-items-center text-primary-foreground"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  <r.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-display text-xl md:text-2xl">{r.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{r.desc}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {r.location}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="h-3 w-3" /> {r.type}
                    </span>
                    {r.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] text-primary-glow normal-case tracking-normal"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenRole(r.title)}
                  className="justify-self-start md:justify-self-end rounded-full border border-border px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition"
                >
                  Apply →
                </button>
              </article>
            ))}

          </div>
        </section>
      </main>
      <Footer />
      <ChatWidget />
      <ApplicationDialog
        open={openRole !== null}
        onOpenChange={(v) => !v && setOpenRole(null)}
        role={openRole}
      />
    </div>
  );
}

