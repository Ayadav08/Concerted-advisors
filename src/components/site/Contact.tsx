import { useReveal } from "@/hooks/use-reveal";
import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  company: z.string().trim().max(120).optional(),
  interest: z.string().trim().max(120).optional(),
  message: z.string().trim().min(1).max(1000),
});


export function Contact() {
  const ref = useReveal<HTMLDivElement>();
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");

  return (
    <section id="contact" className="relative py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div ref={ref} className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <span data-reveal className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-[11px] uppercase tracking-[0.25em] text-primary-glow">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-glow animate-blink" />
              Let's talk
            </span>
            <h2 data-reveal className="mt-6 font-display text-5xl md:text-7xl leading-[1.02]">
              Got a project<br />in mind? <br />We'd love to <span className="text-gradient">hear it.</span>
            </h2>
            <p data-reveal className="mt-6 max-w-md text-muted-foreground">
              Whether it's automating a clunky workflow, integrating AI into
              your platform, or rethinking your cloud setup — tell us where
              you're stuck and we'll figure out the path forward together.
            </p>
          </div>

          <div data-reveal className="relative rounded-3xl border border-border bg-card p-6 md:p-8">
            <div
              className="absolute -inset-px rounded-3xl -z-10 opacity-30 blur-xl"
              style={{ background: "var(--gradient-primary)" }}
            />
            <h3 className="font-display text-2xl">Send us a message</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Fill out the form and we'll get back to you within 24 hours.
            </p>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget as HTMLFormElement);
                const result = schema.safeParse(Object.fromEntries(fd));
                if (!result.success) {
                  setStatus("err");
                  return;
                }
                const { error } = await supabase.from("contact_messages").insert({
                  name: result.data.name,
                  email: result.data.email,
                  company: result.data.company || null,
                  interest: result.data.interest || null,
                  message: result.data.message,
                });
                if (error) {
                  setStatus("err");
                  toast.error("Could not send — please try again.");
                  return;
                }
                setStatus("ok");
                toast.success("Message sent — we'll reply from info@concertedadvisor.com.");
                (e.currentTarget as HTMLFormElement).reset();
              }}
              className="mt-6 grid gap-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name" name="name" placeholder="Your name" />
                <Field label="Email address" name="email" type="email" placeholder="Email id" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Company" name="company" placeholder="Your company name" />
                <Field label="What are you interested in?" name="interest" placeholder="Tally Automation" />
              </div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">
                Tell us about your project
                <textarea
                  name="message"
                  rows={4}
                  maxLength={1000}
                  placeholder="Share a bit about what you're trying to solve…"
                  className="mt-2 w-full rounded-xl bg-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition resize-none normal-case tracking-normal"
                  required
                />
              </label>
              <button
                type="submit"
                className="group mt-2 rounded-xl px-6 py-3.5 text-sm font-medium text-primary-foreground hover:-translate-y-0.5 hover:shadow-glow transition-all duration-300"
                style={{ background: "var(--gradient-primary)" }}
              >
                {status === "ok" ? "Thanks — we'll be in touch." : status === "err" ? "Please check the fields" : "Send message →"}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {[
            { icon: Mail, t: "Email us", v: "info@concertedadvisor.com" },
            { icon: Phone, t: "Call us", v: "+91 96500 04929" },
            { icon: MapPin, t: "Visit us", v: "Noida, India" },
          ].map((c) => (
            <div key={c.t} className="rounded-2xl border border-border bg-card p-5 flex items-start gap-4 hover:border-primary/40 transition-colors">
              <div
                className="h-10 w-10 shrink-0 rounded-xl grid place-items-center text-primary-foreground"
                style={{ background: "var(--gradient-primary)" }}
              >
                <c.icon className="h-4 w-4" strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">{c.t}</div>
                <div className="mt-1 text-sm truncate">{c.v}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="text-xs uppercase tracking-widest text-muted-foreground">
      {label}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        maxLength={255}
        required={name === "name" || name === "email"}
        className="mt-2 w-full rounded-xl bg-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition normal-case tracking-normal"
      />
    </label>
  );
}
