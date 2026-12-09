import { useState } from "react";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { CheckCircle2, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const schema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().min(6, "Enter a valid phone").max(20),
  college: z.string().trim().min(2, "Enter your college / university").max(150),
  dob: z.string().min(1, "Select your date of birth"),
  passoutYear: z
    .string()
    .regex(/^\d{4}$/, "Enter a 4-digit year")
    .refine((v) => {
      const y = Number(v);
      return y >= 1970 && y <= 2035;
    }, "Enter a valid year"),
  qualification: z.string().trim().min(2, "Enter your qualification").max(120),
  currentCompany: z.string().trim().max(150).optional().or(z.literal("")),
  experience: z.string().min(1, "Select experience"),
  noticePeriod: z.string().min(1, "Select notice period"),
  preferredLanguage: z
    .string()
    .trim()
    .min(1, "Enter your preferred programming language")
    .max(120),
  linkedin: z
    .string()
    .trim()
    .max(255)
    .optional()
    .or(z.literal("")),
  portfolio: z
    .string()
    .trim()
    .max(255)
    .optional()
    .or(z.literal("")),
  coverLetter: z.string().trim().max(1500).optional().or(z.literal("")),
});

type Props = {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  role: string | null;
};

export function ApplicationDialog({ open, onOpenChange, role }: Props) {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const resumeFile = fd.get("resume") as File | null;
    fd.delete("resume");
    const data = Object.fromEntries(fd) as Record<string, string>;
    const parsed = schema.safeParse(data);
    const localErrors: Record<string, string> = {};
    if (!parsed.success) {
      parsed.error.issues.forEach((i) => {
        localErrors[i.path[0] as string] = i.message;
      });
    }
    if (!resumeFile || resumeFile.size === 0) {
      localErrors.resume = "Please attach your resume";
    } else {
      const okTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];
      const extOk = /\.(pdf|doc|docx)$/i.test(resumeFile.name);
      if (!okTypes.includes(resumeFile.type) && !extOk) {
        localErrors.resume = "Upload a PDF, DOC or DOCX file";
      } else if (resumeFile.size > 5 * 1024 * 1024) {
        localErrors.resume = "File must be under 5 MB";
      }
    }
    if (Object.keys(localErrors).length) {
      setErrors(localErrors);
      toast.error("Please fix the highlighted fields.");
      return;
    }
    setErrors({});
    setSubmitting(true);
    const p = parsed.data!;

    // Upload resume
    const safeName = resumeFile!.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `${Date.now()}-${crypto.randomUUID()}-${safeName}`;
    const { error: upErr } = await supabase.storage
      .from("resumes")
      .upload(path, resumeFile!, {
        contentType: resumeFile!.type || "application/octet-stream",
        upsert: false,
      });
    if (upErr) {
      setSubmitting(false);
      toast.error("Could not upload resume — please try again.");
      return;
    }
    const { data: signed } = await supabase.storage
      .from("resumes")
      .createSignedUrl(path, 60 * 60 * 24 * 365);

    const { error } = await supabase.from("job_applications").insert({
      role: role ?? "Unspecified",
      full_name: p.fullName,
      email: p.email,
      phone: p.phone,
      college: p.college,
      dob: p.dob,
      passout_year: p.passoutYear,
      qualification: p.qualification,
      current_company: p.currentCompany || null,
      experience: p.experience,
      notice_period: p.noticePeriod,
      preferred_language: p.preferredLanguage,
      linkedin: p.linkedin || null,
      portfolio: p.portfolio || null,
      cover_letter: p.coverLetter || null,
      resume_path: path,
      resume_url: signed?.signedUrl ?? null,
    });
    setSubmitting(false);
    if (error) {
      toast.error("Could not submit — please try again.");
      return;
    }
    setDone(true);
    toast.success("Application received — we'll be in touch at info@concertedadvisor.com.");
  };


  const close = () => {
    onOpenChange(false);
    setTimeout(() => {
      setDone(false);
      setErrors({});
    }, 300);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => (v ? onOpenChange(true) : close())}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-card border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            Apply for <span className="text-gradient">{role ?? "this role"}</span>
          </DialogTitle>
          <DialogDescription>
            Tell us a bit about yourself. Fields marked * are required.
          </DialogDescription>
        </DialogHeader>

        {done ? (
          <div className="py-10 text-center">
            <div className="mx-auto h-14 w-14 rounded-2xl grid place-items-center text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-xl">Application submitted</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Thanks for applying to {role}. Our team will review your profile and reach out on email.
            </p>
            <button
              onClick={close}
              className="mt-6 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground"
              style={{ background: "var(--gradient-primary)" }}
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-4 mt-2">
            <input type="hidden" name="role" value={role ?? ""} />
            <div className="grid gap-4 sm:grid-cols-2">
              <F label="Full name *" name="fullName" placeholder="Ada Lovelace" err={errors.fullName} />
              <F label="Email *" name="email" type="email" placeholder="you@email.com" err={errors.email} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <F label="Phone *" name="phone" placeholder="+91 98XXX XXXXX" err={errors.phone} />
              <F label="Date of birth *" name="dob" type="date" err={errors.dob} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <F label="College / University *" name="college" placeholder="IIT Delhi" err={errors.college} />
              <F label="Year of passout *" name="passoutYear" placeholder="2024" err={errors.passoutYear} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <F label="Highest qualification *" name="qualification" placeholder="B.Tech, Computer Science" err={errors.qualification} />
              <F label="Current company" name="currentCompany" placeholder="Optional" err={errors.currentCompany} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <S label="Experience *" name="experience" err={errors.experience} options={[
                "Fresher",
                "0-1 years",
                "1-3 years",
                "3-5 years",
                "5-8 years",
                "8+ years",
              ]} />
              <S label="Notice period *" name="noticePeriod" err={errors.noticePeriod} options={[
                "Immediate",
                "15 days",
                "30 days",
                "60 days",
                "90 days",
              ]} />
            </div>
            <F label="Preferred programming language *" name="preferredLanguage" placeholder="TypeScript, Python, PHP…" err={errors.preferredLanguage} />
            <div className="grid gap-4 sm:grid-cols-2">
              <F label="LinkedIn" name="linkedin" placeholder="linkedin.com/in/…" err={errors.linkedin} />
              <F label="Portfolio / GitHub" name="portfolio" placeholder="github.com/…" err={errors.portfolio} />
            </div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground">
              Resume * <span className="normal-case tracking-normal text-muted-foreground/70">(PDF, DOC, DOCX — max 5 MB)</span>
              <input
                name="resume"
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                className={`mt-2 w-full rounded-xl bg-background border px-4 py-3 text-sm text-foreground file:mr-3 file:rounded-full file:border-0 file:bg-primary/10 file:px-4 file:py-1.5 file:text-xs file:font-medium file:text-primary hover:file:bg-primary/20 focus:outline-none focus:border-primary transition normal-case tracking-normal ${
                  errors.resume ? "border-destructive" : "border-border"
                }`}
              />
              {errors.resume && <span className="mt-1 block text-[11px] text-destructive normal-case tracking-normal">{errors.resume}</span>}
            </label>

            <label className="text-xs uppercase tracking-widest text-muted-foreground">
              Why you? (optional)
              <textarea
                name="coverLetter"
                rows={4}
                maxLength={1500}
                placeholder="A few lines about what excites you about this role…"
                className="mt-2 w-full rounded-xl bg-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition resize-none normal-case tracking-normal"
              />
            </label>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={close}
                className="rounded-full border border-border px-5 py-2.5 text-sm text-muted-foreground hover:text-foreground transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium text-primary-foreground shadow-soft hover:shadow-glow transition disabled:opacity-70"
                style={{ background: "var(--gradient-primary)" }}
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {submitting ? "Submitting…" : "Submit application"}
              </button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

function F({
  label,
  name,
  type = "text",
  placeholder,
  err,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  err?: string;
}) {
  return (
    <label className="text-xs uppercase tracking-widest text-muted-foreground">
      {label}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className={`mt-2 w-full rounded-xl bg-background border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition normal-case tracking-normal ${
          err ? "border-destructive" : "border-border"
        }`}
      />
      {err && <span className="mt-1 block text-[11px] text-destructive normal-case tracking-normal">{err}</span>}
    </label>
  );
}

function S({
  label,
  name,
  options,
  err,
}: {
  label: string;
  name: string;
  options: string[];
  err?: string;
}) {
  return (
    <label className="text-xs uppercase tracking-widest text-muted-foreground">
      {label}
      <select
        name={name}
        defaultValue=""
        className={`mt-2 w-full rounded-xl bg-background border px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary transition normal-case tracking-normal ${
          err ? "border-destructive" : "border-border"
        }`}
      >
        <option value="" disabled>Select…</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      {err && <span className="mt-1 block text-[11px] text-destructive normal-case tracking-normal">{err}</span>}
    </label>
  );
}
