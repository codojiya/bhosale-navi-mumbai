"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  Info,
  Upload,
} from "lucide-react";
import { company } from "@/data/site";

export function CareerForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [position, setPosition] = useState("");
  const [experience, setExperience] = useState("");
  const [expectedCtc, setExpectedCtc] = useState("");
  const [note, setNote] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    kind: "idle" | "success" | "unconfigured" | "error";
    text: string;
  }>({ kind: "idle", text: "" });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ kind: "idle", text: "" });

    try {
      const fd = new FormData();
      fd.set("name", name);
      fd.set("email", email);
      fd.set("phone", phone);
      fd.set("position", position);
      fd.set("experience", experience);
      fd.set("expectedCtc", expectedCtc);
      fd.set("note", note);
      fd.set("consent", String(consent));
      fd.set("pageUrl", window.location.href);
      fd.set("companyWebsite", honeypot);
      if (resume) fd.set("resume", resume);

      const res = await fetch("/api/careers", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();

      if (res.ok && data.delivered) {
        setStatus({
          kind: "success",
          text: data.message || "Your application has been submitted.",
        });
        setName("");
        setEmail("");
        setPhone("");
        setPosition("");
        setExperience("");
        setExpectedCtc("");
        setNote("");
        setResume(null);
        setConsent(false);
      } else if (res.status === 503 && data.mode === "unconfigured") {
        setStatus({ kind: "unconfigured", text: data.message });
      } else {
        setStatus({
          kind: "error",
          text: data.message || "Please verify your details and try again.",
        });
      }
    } catch {
      setStatus({
        kind: "error",
        text: `Unable to submit right now. Please email your CV to ${company.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full bg-transparent border-b border-rule-light py-3 text-sm text-ink placeholder:text-ink-muted/80  focus:border-brand transition-colors";
  const labelClass = "block eyebrow text-ink-muted mb-1.5";

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-rule-light bg-paper p-6 sm:p-8 lg:p-10"
    >
      <div className="mb-8">
        <p className="eyebrow text-brand mb-2">Talent Desk</p>
        <h2 className="text-2xl font-light tracking-tight">
          Submit Your Profile
        </h2>
        <p className="mt-2 text-sm text-ink-muted leading-relaxed">
          Share your background and role of interest. Our team reviews every
          profile for upcoming opportunities across site engineering, project
          management, architecture, and corporate functions.
        </p>
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="career-hp">Company Website</label>
        <input
          id="career-hp"
          type="text"
          tabIndex={-1}
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="c-name" className={labelClass}>
            Full Name *
          </label>
          <input
            id="c-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="c-phone" className={labelClass}>
            Phone *
          </label>
          <input
            id="c-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="c-email" className={labelClass}>
            Email *
          </label>
          <input
            id="c-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="c-pos" className={labelClass}>
            Position of Interest *
          </label>
          <input
            id="c-pos"
            type="text"
            required
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            placeholder="e.g., Site Engineer, Sales Manager"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="c-exp" className={labelClass}>
            Experience (Years) *
          </label>
          <input
            id="c-exp"
            type="text"
            required
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            placeholder="e.g., 4 Years"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="c-ctc" className={labelClass}>
            Expected CTC *
          </label>
          <input
            id="c-ctc"
            type="text"
            required
            value={expectedCtc}
            onChange={(e) => setExpectedCtc(e.target.value)}
            placeholder="e.g., Negotiable"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="c-resume" className={labelClass}>
            Resume (PDF, max 5MB)
          </label>
          <label
            htmlFor="c-resume"
            className="mt-1 flex items-center justify-between gap-4 border border-dashed border-ink/25 bg-surface/50 px-4 py-4 cursor-pointer hover:border-brand transition-colors"
          >
            <div className="flex items-center gap-3 text-sm text-ink-muted">
              <Upload className="w-4 h-4 text-brand shrink-0" />
              <span className="truncate">
                {resume ? resume.name : "Choose PDF resume file"}
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink shrink-0">
              Browse
            </span>
          </label>
          <input
            id="c-resume"
            type="file"
            accept="application/pdf"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0] || null;
              setResume(file);
            }}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="c-note" className={labelClass}>
            Brief Note (Optional)
          </label>
          <textarea
            id="c-note"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Highlight relevant experience or project sectors..."
            className={`${inputClass} resize-y`}
          />
        </div>
      </div>

      <div className="mt-6">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            required
            className="mt-1 w-4 h-4 accent-brand shrink-0"
          />
          <span className="text-xs text-ink-muted leading-relaxed">
            I authorize <strong>{company.name}</strong> to review and retain
            this application for recruitment purposes in accordance with the
            Privacy Policy.
          </span>
        </label>
      </div>

      {status.kind !== "idle" && (
        <div
          role={status.kind === "error" ? "alert" : "status"}
          className={`mt-6 p-4 border text-xs leading-relaxed flex items-start gap-3 ${
            status.kind === "success"
              ? "border-emerald-600/40 bg-emerald-500/10 text-emerald-900"
              : status.kind === "unconfigured"
                ? "border-amber-700/35 bg-amber-50 text-ink"
                : "border-brand/40 bg-brand/10 text-brand"
          }`}
        >
          {status.kind === "success" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
          ) : status.kind === "unconfigured" ? (
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-brand" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-brand" />
          )}
          <div className="space-y-2">
            <p>{status.text}</p>
            {status.kind === "unconfigured" && (
              <a
                href={`mailto:${company.email}?subject=${encodeURIComponent(
                  `Career Application — ${position || "General"} (${name})`,
                )}&body=${encodeURIComponent(
                  `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nPosition: ${position}\nExperience: ${experience}\nExpected CTC: ${expectedCtc}\n\n${note}`,
                )}`}
                className="inline-block underline underline-offset-4 font-medium hover:text-brand"
              >
                Email Application to {company.email}
              </a>
            )}
          </div>
        </div>
      )}

      <div className="mt-8">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2.5 bg-obsidian text-inverse px-7 py-3.5 text-xs font-medium uppercase tracking-[0.12em] hover:bg-brand disabled:opacity-60 transition-colors cursor-pointer"
        >
          <span>{submitting ? "Submitting..." : "Submit Application"}</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
