import { useState } from "react";
import { useReveal } from "@/hooks/use-reveal";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  GraduationCap,
  Cloud,
  Zap,
  Shield,
  Database,
  Sparkles,
  Brain,
  FileSpreadsheet,
  Server,
  KeyRound,
  LogOut,
  BookOpen,
  BarChart3,
  Workflow,
  Printer,
  Truck,
  QrCode,
  Building2,
} from "lucide-react";

type Solution = {
  displayOrder: number;
  tag: string;
  icon: typeof GraduationCap;
  title: string;
  tagline: string;
  desc: string;
  footer: string;
  sections: {
    heading: string;
    icon: typeof GraduationCap;
    items: string[];
  }[];
  highlight: {
    label: string;
    value: string;
  }[];
};

const solutions: Solution[] = [
  {
    displayOrder: 1,
    tag: "ERP · QR Production",
    icon: Printer,
    title: "Label Printing Vendor ERP & QR Traceability",
    tagline: "From purchase-order API intake to QR-verified production, packaging and dispatch.",
    desc:
      "One integrated production platform combining the label-printing vendor ERP with QR-based traceability. Receive company purchase orders through an API, then coordinate bulk data, QR generation, production, printing, inspection, packaging, warehouse movement and dispatch in one connected workflow.",
    footer: "Vendor ERP · QR Management · Production · Dispatch",
    sections: [
      {
        heading: "Purchase Orders & Data Intake",
        icon: Workflow,
        items: [
          "Receive company purchase orders through an API",
          "Import bulk customer and product data from Excel or CSV",
          "Validate records and detect duplicate orders or identifiers",
          "Organize requests by customer and track processing status",
        ],
      },
      {
        heading: "Smart QR Code Management",
        icon: QrCode,
        items: [
          "Generate unique QR codes and serial numbers in bulk",
          "Map QR codes to products and production batches",
          "Configure QR data and prevent duplicate identifiers",
          "Scan, identify and securely verify QR codes",
        ],
      },
      {
        heading: "Production & Batch Control",
        icon: Workflow,
        items: [
          "Plan production and create, approve and manage batches",
          "Track quantities, work in progress and production status",
          "Monitor production progress across active work",
          "Keep a history of production activity for each batch",
        ],
      },
      {
        heading: "Print Production",
        icon: Printer,
        items: [
          "Move purchase orders into printing and coordinate production work",
          "Generate labels and bulk PDFs from production data",
          "Configure label formats for business requirements",
          "Monitor batch-wise print jobs, reprints and print history",
        ],
      },
      {
        heading: "Quality Control & Verification",
        icon: Shield,
        items: [
          "Scan QR codes and verify printed labels",
          "Inspect batches and identify defects before packaging",
          "Track accepted and rejected quantities with approval steps",
          "Keep inspection history and quality reports",
        ],
      },
      {
        heading: "Packet & Carton Management",
        icon: Database,
        items: [
          "Create packets and cartons with unique identification",
          "Map batches to packets and packets to cartons",
          "Manage quantities and generate carton QR codes",
          "Verify packaging contents before warehouse movement",
        ],
      },
      {
        heading: "Warehouse & Dispatch",
        icon: Truck,
        items: [
          "Identify cartons and verify them with QR scanning",
          "Track batches and products during warehouse movement",
          "Move completed print orders into dispatch and manage shipment quantities",
          "Keep digital packaging, dispatch and shipment records",
        ],
      },
      {
        heading: "Order Tracking & Reporting",
        icon: BarChart3,
        items: [
          "Follow each order from API intake through printing and dispatch",
          "View production, QR generation, print and verification status",
          "Monitor quality, packaging, cartons and dispatch progress",
          "Review operational activity and batch performance centrally",
        ],
      },
      {
        heading: "Business Outcomes & Differentiators",
        icon: Sparkles,
        items: [
          "Connect purchase orders, QR production and fulfillment in one workflow",
          "Trace each QR across product, batch, print, inspection, packaging and dispatch records",
          "Scan a packet or carton to identify its contents and batch history",
          "Reduce manual processing, duplicate records and disconnected spreadsheets",
          "Configure QR data, labels, approvals, packaging flows and reports",
        ],
      },
      {
        heading: "Designed for Operational Teams",
        icon: Building2,
        items: [
          "Manufacturing, industrial production and label printing",
          "Packaging, agriculture, procurement and commodity distribution",
          "FMCG, consumer products, retail and supply chains",
          "Warehousing, logistics and government distribution projects",
        ],
      },
    ],
    highlight: [
      { label: "Order Intake", value: "API + CSV" },
      { label: "Lifecycle", value: "PO to dispatch" },
      { label: "Traceability", value: "QR-to-carton" },
    ],
  },
  {
    displayOrder: 4,
    tag: "LMS · AI",
    icon: GraduationCap,
    title: "Moodle LMS Developer",
    tagline: "AI-powered learning, engineered for every classroom.",
    desc:
      "Every school is different. We design and build custom Moodle experiences enriched with AI — from adaptive learning paths to intelligent tutors — so your students get the exact teaching tools they need.",
    footer: "Education · AI · Tech",
    sections: [
      {
        heading: "Custom LMS Development",
        icon: BookOpen,
        items: [
          "Tailored Moodle themes, plugins & workflows",
          "Course, curriculum & assessment builders",
          "Role-based access for admins, teachers, students & parents",
          "Seamless integration with Zoom, Google Workspace & MS Teams",
        ],
      },
      {
        heading: "AI Learning Features",
        icon: Brain,
        items: [
          "AI tutor chatbot for 24/7 student doubt-solving",
          "Auto-generated quizzes & question banks from course material",
          "Smart grading and instant feedback on assignments",
          "Personalised learning paths powered by performance analytics",
        ],
      },
      {
        heading: "Engagement & Insights",
        icon: BarChart3,
        items: [
          "Real-time dashboards for teachers and school leadership",
          "Attendance, progress and performance analytics",
          "Gamified badges, leaderboards & certificates",
          "Multilingual content delivery for regional inclusivity",
        ],
      },
    ],
    highlight: [
      { label: "AI Tutors", value: "24/7" },
      { label: "Custom Plugins", value: "∞" },
      { label: "Roles", value: "Multi" },
    ],
  },
  {
    displayOrder: 2,
    tag: "Cloud · AWS",
    icon: Cloud,
    title: "Cloud Drive",
    tagline: "A private, secure alternative to OneDrive — fully under your control.",
    desc:
      "A secure cloud file-management platform built on AWS where your team collaborates on Word and Excel files with enterprise-grade security, master-level session control and full data ownership.",
    footer: "AWS · Infrastructure · Security",
    sections: [
      {
        heading: "Authentication & Access",
        icon: KeyRound,
        items: [
          "AWS Cognito or Keycloak for secure login",
          "Token-based authentication & session management",
          "Role-based access — Admin (Master) and Users",
          "File-level permissions and sharing controls",
        ],
      },
      {
        heading: "Storage & Application Layer",
        icon: Server,
        items: [
          "Amazon EC2 / Elastic Beanstalk hosted app layer",
          "Amazon S3 or EFS for durable, backed-up file storage",
          "Dashboard to upload, open, edit & download Word/Excel",
          "Admin control panel with full audit visibility",
        ],
      },
      {
        heading: "Master Logout Mechanism",
        icon: LogOut,
        items: [
          "Sessions tracked in DynamoDB / ElastiCache (Redis)",
          "Master user logout triggers a Global Logout Flag",
          "All active sessions are instantly invalidated",
          "Every user is auto-redirected to the login screen",
        ],
      },
      {
        heading: "Security & Scalability",
        icon: Shield,
        items: [
          "End-to-end HTTPS communication",
          "Session timeout & auto logout policies",
          "Auto-scaling to support unlimited concurrent users",
          "Highly available architecture with S3 durability",
        ],
      },
    ],
    highlight: [
      { label: "Data Ownership", value: "100%" },
      { label: "Uptime", value: "HA" },
      { label: "Storage", value: "∞ S3" },
    ],
  },
  {
    displayOrder: 3,
    tag: "ERP · AI",
    icon: Database,
    title: "AI-Powered ERP",
    tagline: "One intelligent system to run your entire business.",
    desc:
      "A modern, modular ERP built for growing companies — unifying finance, HR, inventory, sales and operations on a single platform, supercharged with AI that predicts, automates and advises in real time.",
    footer: "ERP · AI · Enterprise",
    sections: [
      {
        heading: "Core ERP Modules",
        icon: Server,
        items: [
          "Finance & accounting with real-time ledgers",
          "HR, payroll & attendance management",
          "Inventory, procurement & supply chain",
          "Sales, CRM & customer lifecycle tracking",
        ],
      },
      {
        heading: "AI Intelligence Layer",
        icon: Brain,
        items: [
          "Demand forecasting & smart inventory planning",
          "AI copilot to query business data in plain English",
          "Anomaly detection for fraud & error prevention",
          "Predictive cash-flow and revenue insights",
        ],
      },
      {
        heading: "Automation & Workflows",
        icon: Workflow,
        items: [
          "No-code workflow builder for approvals",
          "Auto-generated invoices, POs & reports",
          "Smart notifications & escalation rules",
          "Document AI — extract data from bills & contracts",
        ],
      },
      {
        heading: "Enterprise Ready",
        icon: Shield,
        items: [
          "Role-based access with audit trails",
          "Multi-branch, multi-currency & GST compliant",
          "Open APIs to connect banks, CRMs & e-commerce",
          "Cloud or on-premise deployment options",
        ],
      },
    ],
    highlight: [
      { label: "Modules", value: "12+" },
      { label: "AI Copilot", value: "Built-in" },
      { label: "Deployment", value: "Cloud/On-Prem" },
    ],
  },
  {
    displayOrder: 5,
    tag: "Automation · AI",
    icon: Zap,
    title: "Tally Automation",
    tagline: "AI-driven accounting automation for modern finance teams.",
    desc:
      "Eliminate manual data entry in Tally. Our intelligent automation reads invoices, reconciles ledgers and pushes clean entries into Tally — powered by AI, built for accuracy and scale.",
    footer: "Accounting · AI · ERP",
    sections: [
      {
        heading: "AI Data Entry & OCR",
        icon: FileSpreadsheet,
        items: [
          "AI-powered OCR reads invoices, bills & receipts",
          "Auto-classification of expense heads and ledgers",
          "Bulk import from Excel, email attachments & WhatsApp",
          "Duplicate detection to prevent double entries",
        ],
      },
      {
        heading: "Smart Reconciliation",
        icon: Workflow,
        items: [
          "Auto bank statement reconciliation with Tally",
          "GST 2A/2B matching with purchase entries",
          "Vendor & customer ledger auto-matching",
          "AI-flagged mismatches for one-click review",
        ],
      },
      {
        heading: "AI Insights & Assistant",
        icon: Sparkles,
        items: [
          "Conversational AI to query Tally data in plain English",
          "Cash-flow, GST & profitability dashboards",
          "Predictive alerts for dues, payments & compliance",
          "Auto-generated MIS reports for management",
        ],
      },
      {
        heading: "Integrations",
        icon: Database,
        items: [
          "Sync with e-invoicing & e-way bill portals",
          "Connect banks, payment gateways & POS systems",
          "APIs to link CRMs, ERPs and custom tools",
          "Scheduled backups and secure cloud sync",
        ],
      },
    ],
    highlight: [
      { label: "Manual Entry", value: "-90%" },
      { label: "Accuracy", value: "99%+" },
      { label: "AI Assistant", value: "Live" },
    ],
  },
];

export function Solutions() {
  const ref = useReveal<HTMLDivElement>();
  const [active, setActive] = useState<Solution | null>(null);
  return (
    <section id="solutions" className="relative py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <span data-reveal className="text-[11px] uppercase tracking-[0.3em] text-primary-glow">
            Our projects
          </span>
          <h2 data-reveal className="mt-4 font-display text-5xl md:text-6xl">
            Our Solutions
          </h2>
          <p data-reveal className="mt-6 text-base md:text-lg text-muted-foreground">
            Five purpose-built software solutions — engineered with AI,
            cloud and automation — to solve real business challenges for
            schools, teams and modern enterprises.
          </p>
        </div>

        <div className="mt-16 space-y-8">
          {solutions
            .slice()
            .sort((a, b) => a.displayOrder - b.displayOrder)
            .map((s, i) => (
            <article
              key={s.title}
              data-reveal
              style={{ transitionDelay: `${i * 100}ms` }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 md:p-10 transition-all duration-500 hover:border-primary/40 hover:shadow-elegant"
            >
              <div
                className="absolute -top-32 -right-32 h-72 w-72 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{ background: "var(--gradient-primary)" }}
              />

              <div className="relative grid gap-10 lg:grid-cols-[1fr_2fr]">
                {/* Left: intro */}
                <div>
                  <div
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl text-primary-foreground transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
                    style={{ background: "var(--gradient-primary)" }}
                  >
                    <s.icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <span className="mt-6 inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-primary-glow">
                    {s.tag}
                  </span>
                  <h3 className="mt-4 font-display text-3xl md:text-4xl">{s.title}</h3>
                  <p className="mt-3 text-sm font-medium text-primary-glow/90">
                    {s.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {s.desc}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {s.highlight.map((h) => (
                      <div
                        key={h.label}
                        className="rounded-2xl border border-border/70 bg-background/40 p-3 text-center"
                      >
                        <div className="font-display text-lg text-foreground">
                          {h.value}
                        </div>
                        <div className="mt-1 text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                          {h.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: feature grid */}
                <div className="grid gap-4 sm:grid-cols-2">
                  {s.sections.slice(0, 4).map((sec) => (
                    <div
                      key={sec.heading}
                      className="rounded-2xl border border-border/70 bg-background/30 p-5 transition-colors hover:border-primary/40"
                    >
                      <div className="flex items-center gap-2">
                        <sec.icon
                          className="h-4 w-4 text-primary-glow"
                          strokeWidth={1.75}
                        />
                        <h4 className="text-sm font-semibold tracking-wide">
                          {sec.heading}
                        </h4>
                      </div>
                      <ul className="mt-3 space-y-2">
                        {sec.items.map((it) => (
                          <li
                            key={it}
                            className="flex gap-2 text-xs leading-relaxed text-muted-foreground"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary-glow" />
                            <span>{it}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative mt-8 pt-6 border-t border-border flex items-center justify-between text-[11px] uppercase tracking-widest text-muted-foreground">
                <span>{s.footer}</span>
                <button
                  type="button"
                  onClick={() => setActive(s)}
                  className="text-primary-glow transition-all hover:tracking-[0.25em] cursor-pointer"
                >
                  Explore →
                </button>
              </div>
            </article>
            ))}
        </div>
      </div>

      <Dialog open={!!active} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto border-border bg-card">
          {active && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4">
                  <div
                    className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-primary-foreground"
                    style={{ background: "var(--gradient-primary)" }}
                  >
                    <active.icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-primary-glow">
                      {active.tag}
                    </span>
                    <DialogTitle className="mt-2 font-display text-2xl md:text-3xl">
                      {active.title}
                    </DialogTitle>
                  </div>
                </div>
                <DialogDescription className="pt-3 text-sm leading-relaxed text-muted-foreground">
                  {active.tagline} — {active.desc}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-2 grid grid-cols-3 gap-3">
                {active.highlight.map((h) => (
                  <div
                    key={h.label}
                    className="rounded-2xl border border-border/70 bg-background/40 p-3 text-center"
                  >
                    <div className="font-display text-lg text-foreground">{h.value}</div>
                    <div className="mt-1 text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                      {h.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {active.sections.map((sec) => (
                  <div
                    key={sec.heading}
                    className="rounded-2xl border border-border/70 bg-background/30 p-5"
                  >
                    <div className="flex items-center gap-2">
                      <sec.icon className="h-4 w-4 text-primary-glow" strokeWidth={1.75} />
                      <h4 className="text-sm font-semibold tracking-wide">{sec.heading}</h4>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {sec.items.map((it) => (
                        <li
                          key={it}
                          className="flex gap-2 text-xs leading-relaxed text-muted-foreground"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary-glow" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <p className="pt-2 text-[11px] uppercase tracking-widest text-muted-foreground">
                {active.footer}
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
