"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle, Info } from "lucide-react";
import { company } from "@/data/site";

type EnquiryType =
  | "general"
  | "project"
  | "site-visit"
  | "brochure-request"
  | "commercial"
  | "jv-contracting";

export function EnquiryForm({
  defaultType = "general",
  projectName,
  heading = "Register Your Enquiry",
  subtitle = "Leave your details and our corporate desk in CBD Belapur will connect with you.",
  theme = "light",
}: {
  defaultType?: EnquiryType;
  projectName?: string;
  heading?: string;
  subtitle?: string;
  theme?: "light" | "dark";
}) {
  const isDark = theme === "dark";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(defaultType);
  const [message, setMessage] = useState("");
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

    const params = new URLSearchParams(window.location.search);

    const payload = {
      name,
      email,
      phone,
      enquiryType,
      projectName,
      message,
      consent,
      pageUrl: window.location.href,
      referrer: document.referrer || undefined,
      utmSource: params.get("utm_source") || undefined,
      utmMedium: params.get("utm_medium") || undefined,
      utmCampaign: params.get("utm_campaign") || undefined,
      submittedAt: new Date().toISOString(),
      companyWebsite: honeypot,
    };

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (res.ok && data.delivered) {
        setStatus({
          kind: "success",
          text:
            data.message ||
            "Thank you. Your enquiry has been received by Bhosale Patekar Group.",
        });
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
        setConsent(false);
      } else if (res.status === 503 && data.mode === "unconfigured") {
        setStatus({
          kind: "unconfigured",
          text: data.message,
        });
      } else {
        setStatus({
          kind: "error",
          text: data.message || "Please review your details and try again.",
        });
      }
    } catch {
      setStatus({
        kind: "error",
        text: "Network error while submitting. Please call +91 70282 44344 or email info@bhosalepatekargroup.com directly.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = `w-full bg-transparent border-b py-3 text-sm transition-colors  ${
    isDark
      ? "border-rule-dark text-inverse placeholder:text-inverse-muted/70 focus:border-brand"
      : "border-rule-light text-ink placeholder:text-ink-muted/80 focus:border-brand"
  }`;

  const labelClass = `block eyebrow mb-1.5 ${
    isDark ? "text-inverse-muted" : "text-ink-muted"
  }`;

  return (
    <form
      onSubmit={handleSubmit}
      className={`border p-6 sm:p-8 lg:p-10 ${
        isDark
          ? "border-rule-dark bg-obsidian text-inverse"
          : "border-rule-light bg-paper text-ink"
      }`}
    >
      <div className="mb-8">
        <p className="eyebrow text-brand mb-2">
          {projectName
            ? `Project Desk · ${projectName}`
            : "Corporate Sales Desk"}
        </p>
        <h3 className="text-2xl font-light tracking-tight">{heading}</h3>
        <p
          className={`mt-2 text-sm leading-relaxed ${
            isDark ? "text-inverse-muted" : "text-ink-muted"
          }`}
        >
          {subtitle}
        </p>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="companyWebsite">Company Website</label>
        <input
          id="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor={`enq-name-${defaultType}`} className={labelClass}>
            Full Name *
          </label>
          <input
            id={`enq-name-${defaultType}`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`enq-phone-${defaultType}`} className={labelClass}>
            Phone Number *
          </label>
          <input
            id={`enq-phone-${defaultType}`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`enq-email-${defaultType}`} className={labelClass}>
            Email Address *
          </label>
          <input
            id={`enq-email-${defaultType}`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`enq-type-${defaultType}`} className={labelClass}>
            Enquiry Type
          </label>
          <select
            id={`enq-type-${defaultType}`}
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
            className={`${inputClass} cursor-pointer ${
              isDark ? "bg-obsidian" : "bg-paper"
            }`}
          >
            <option value="general">General Enquiry</option>
            <option value="project">Project Information</option>
            <option value="site-visit">Schedule a Site Visit</option>
            <option value="brochure-request">
              Request Brochure / Floor Plans / RERA
            </option>
            <option value="commercial">Commercial Space Enquiry</option>
            <option value="jv-contracting">
              Joint Venture / Civil Contracting
            </option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`enq-msg-${defaultType}`} className={labelClass}>
            Message (Optional)
          </label>
          <textarea
            id={`enq-msg-${defaultType}`}
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              projectName
                ? `Share any questions regarding ${projectName}...`
                : "Share your preferred location, requirements, or site-visit date..."
            }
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
          <span
            className={`text-xs leading-relaxed ${
              isDark ? "text-inverse-muted" : "text-ink-muted"
            }`}
          >
            I authorize <strong>{company.name}</strong> and its representatives
            to contact me via Call, SMS, Email, or WhatsApp regarding this
            enquiry. This consent applies as per our Privacy Policy.
          </span>
        </label>
      </div>

      {status.kind !== "idle" && (
        <div
          role={status.kind === "error" ? "alert" : "status"}
          className={`mt-6 p-4 border text-xs leading-relaxed flex items-start gap-3 ${
            status.kind === "success"
              ? "border-emerald-600/40 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200"
              : status.kind === "unconfigured"
                ? isDark
                  ? "border-stone-gold/50 bg-stone-gold/10 text-inverse"
                  : "border-amber-700/35 bg-amber-50 text-ink"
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
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={`mailto:${company.email}?subject=${encodeURIComponent(
                    `Enquiry${projectName ? ` — ${projectName}` : ""} (${name})`,
                  )}&body=${encodeURIComponent(
                    `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nType: ${enquiryType}\n\n${message}`,
                  )}`}
                  className="underline underline-offset-4 font-medium hover:text-brand"
                >
                  Send via Email
                </a>
                <a
                  href={company.whatsappHref(
                    `Hello Bhosale Patekar Group, I am ${name} (${phone}). Enquiring about ${
                      projectName || enquiryType
                    }. ${message}`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 font-medium hover:text-brand"
                >
                  Continue on WhatsApp
                </a>
                <a
                  href={company.phoneHref}
                  className="underline underline-offset-4 font-medium hover:text-brand"
                >
                  Call {company.phoneDisplay}
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2.5 bg-brand text-white px-7 py-3.5 text-xs font-medium uppercase tracking-[0.12em] hover:bg-brand-hover disabled:opacity-60 transition-colors cursor-pointer"
        >
          <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>

        <a
          href={company.phoneHref}
          className={`text-xs font-mono uppercase tracking-[0.1em] hover:text-brand transition-colors ${
            isDark ? "text-inverse-muted" : "text-ink-muted"
          }`}
        >
          Direct: {company.phoneDisplay}
        </a>
      </div>
    </form>
  );
}
