import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ChatWidget } from "@/components/site/ChatWidget";
import { useReveal } from "@/hooks/use-reveal";
import { ArrowUpRight, Calendar } from "lucide-react";

const posts = [
  {
    tag: "AI · LMS",
    title: "Building a 24/7 AI tutor inside Moodle",
    excerpt:
      "How we combine retrieval-augmented generation with course content to give every student a private tutor — without hallucinating.",
    date: "Jun 2026",
    readTime: "8 min read",
  },
  {
    tag: "Cloud · AWS",
    title: "Master Logout: designing a global session kill-switch",
    excerpt:
      "A step-by-step walkthrough of the DynamoDB global-flag pattern powering enterprise Cloud Drive deployments.",
    date: "May 2026",
    readTime: "6 min read",
  },
  {
    tag: "Automation · Tally",
    title: "From paper invoices to clean ledgers in 40 seconds",
    excerpt:
      "Our AI OCR pipeline, the guardrails that prevent double entries, and how it plugs straight into Tally.",
    date: "May 2026",
    readTime: "7 min read",
  },
  {
    tag: "Culture",
    title: "Why we stayed small — and shipped more",
    excerpt:
      "Ten years of building intelligent software with a tight, senior team. Lessons on hiring, ownership and speed.",
    date: "Apr 2026",
    readTime: "5 min read",
  },
  {
    tag: "Security",
    title: "A pragmatic guide to RBAC for private clouds",
    excerpt:
      "Role hierarchies, file-level permissions and audit trails — how we harden Cloud Drive for regulated customers.",
    date: "Apr 2026",
    readTime: "9 min read",
  },
  {
    tag: "AI · Finance",
    title: "Talking to your books: conversational analytics on Tally",
    excerpt:
      "What it takes to let a CFO ask 'what's my GST liability this quarter?' — and get the right answer instantly.",
    date: "Mar 2026",
    readTime: "6 min read",
  },
];

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Insights & Blog — Concerted Advisor" },
      {
        name: "description",
        content:
          "Notes on AI, cloud infrastructure and automation from the Concerted Advisor engineering team.",
      },
      { property: "og:title", content: "Insights — Concerted Advisor" },
      {
        property: "og:description",
        content: "AI, cloud and automation notes from the Concerted Advisor team.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

function BlogPage() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main ref={ref} className="pt-32">
        <section className="mx-auto max-w-7xl px-6 py-20">
          <span data-reveal className="text-[11px] uppercase tracking-[0.3em] text-primary-glow">
            Insights
          </span>
          <h1 data-reveal className="mt-4 font-display text-5xl md:text-7xl max-w-4xl">
            Notes from the engineering floor.
          </h1>
          <p data-reveal className="mt-6 max-w-2xl text-muted-foreground text-base md:text-lg">
            Deep dives on how we design AI features, secure infrastructure and
            automation for the products we ship.
          </p>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-24 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <article
              key={p.title}
              data-reveal
              style={{ transitionDelay: `${i * 60}ms` }}
              className="group flex flex-col rounded-3xl border border-border bg-card p-7 hover:-translate-y-1 hover:border-primary/40 hover:shadow-elegant transition-all duration-500"
            >
              <span className="inline-block w-max rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-primary-glow">
                {p.tag}
              </span>
              <h3 className="mt-4 font-display text-2xl leading-tight">{p.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">
                {p.excerpt}
              </p>
              <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-[11px] uppercase tracking-widest text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {p.date} · {p.readTime}
                </span>
                <ArrowUpRight className="h-4 w-4 text-primary-glow opacity-0 group-hover:opacity-100 transition" />
              </div>
            </article>
          ))}
        </section>
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
