import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Solutions } from "@/components/site/Solutions";
import { About } from "@/components/site/About";
import { Process } from "@/components/site/Process";
import { Values } from "@/components/site/Values";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { ChatWidget } from "@/components/site/ChatWidget";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Concerted Advisor — Where technology meets purpose" },
      {
        name: "description",
        content:
          "Concerted Advisor builds modern business software, including one integrated label-printing ERP and QR production traceability system, Moodle LMS, Cloud Drive, AI-powered ERP and AI-enabled Tally automation.",
      },
      { property: "og:title", content: "Concerted Advisor — Where technology meets purpose" },
      {
        property: "og:description",
        content:
          "Explore five connected software solutions for QR-traceable label production, education, cloud collaboration, business operations and accounting automation.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Solutions />
        <About />
        <Process />
        <Values />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
