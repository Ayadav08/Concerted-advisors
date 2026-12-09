import { createFileRoute } from "@tanstack/react-router";
import { generateText } from "ai";
import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";

type ChatMessage = { role: "user" | "assistant" | "system"; content: string };

const SYSTEM_PROMPT = `You are Ada, the AI assistant for Concerted Advisor, an IT startup established in 2016 in Noida, India.

Concerted Advisor builds five software products:
1. Label Printing Vendor ERP & QR-Based Production and Traceability: One integrated system that receives company purchase orders through an API and coordinates the full journey from bulk Excel/CSV intake and validation through unique QR and serial generation, production batches, label/PDF printing, quality inspection, packet/carton mapping, warehouse scanning, dispatch and centralized reporting. It supports high-volume operations and end-to-end traceability.
2. Moodle LMS: Custom Moodle themes, plugins and workflows, with AI tutors, adaptive learning paths, auto-generated quizzes, smart grading, multilingual delivery, and integrations such as Zoom, Google Workspace and Microsoft Teams.
3. Cloud Drive: A private file-management platform designed for AWS, with secure authentication, role-based permissions, file storage, audit visibility and a master logout capability that invalidates active sessions.
4. Tally Automation: AI and OCR for invoices, ledger classification, bank and GST reconciliation, conversational Tally queries, MIS reporting and integrations with e-invoicing, e-way bills and banks.
5. AI-Powered ERP: A modular system for finance, HR, payroll, inventory, procurement, sales and CRM, with an AI copilot, forecasting, anomaly detection, Document AI, approval workflows and cloud or on-premise deployment.

You can also answer questions about careers, the Discover → Design → Build → Scale process, company values and contact details. For general enquiries, share info@concertedadvisor.com.

Keep answers friendly, professional and concise. Use a short list when it improves clarity. If a question is outside the company's scope, gently redirect it. Never invent pricing, delivery timelines or client names.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = (await request.json()) as { messages?: ChatMessage[] };
          const messages = Array.isArray(body.messages) ? body.messages : [];
          if (messages.length === 0) {
            return new Response("Missing messages", { status: 400 });
          }

          const key = process.env.LOVABLE_API_KEY;
          if (!key) {
            return new Response("Missing LOVABLE_API_KEY", { status: 500 });
          }

          const gateway = createLovableAiGatewayProvider(key);
          const { text } = await generateText({
            model: gateway("google/gemini-3-flash-preview"),
            system: SYSTEM_PROMPT,
            messages: messages.map((m) => ({ role: m.role, content: m.content })),
          });

          return Response.json({ reply: text });
        } catch (err) {
          const message = err instanceof Error ? err.message : "Unknown error";
          const status = /429/.test(message) ? 429 : /402/.test(message) ? 402 : 500;
          return Response.json({ error: message }, { status });
        }
      },
    },
  },
});
