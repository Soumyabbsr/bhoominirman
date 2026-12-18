"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CircleCheck, Loader2, Mail, RotateCcw, ShieldCheck } from "lucide-react";
import { cn } from "./ui";
import { projectBudgets, projectTypes } from "@/lib/content";
import { WhatsAppIcon } from "./Interactive";

type FieldKey = "name" | "email" | "phone" | "type";
type Errors = Partial<Record<FieldKey, string>>;

type SubmittedState = {
  referenceId: string;
  whatsappUrl: string;
  mailtoUrl: string;
  summary: {
    name: string;
    company: string;
    email: string;
    phone: string;
    location: string;
    typeLabel: string;
    budgetLabel: string;
  };
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm({
  compact = false,
  defaultType = "",
  tone = "light",
}: {
  compact?: boolean;
  defaultType?: string;
  tone?: "light" | "dark";
}) {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedState | null>(null);
  const selectRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    if (defaultType || !selectRef.current) return;
    const q = new URLSearchParams(window.location.search).get("service");
    if (q && projectTypes.some((p) => p.value === q)) {
      selectRef.current.value = q;
    }
  }, [defaultType]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);

    const formEl = e.currentTarget;
    const fd = new FormData(formEl);

    const payload = {
      name: String(fd.get("name") || "").trim(),
      company: String(fd.get("company") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      location: String(fd.get("location") || "").trim(),
      type: String(fd.get("type") || ""),
      budget: String(fd.get("budget") || ""),
      requirements: String(fd.get("requirements") || "").trim(),
    };

    const next: Errors = {};
    const digits = payload.phone.replace(/\D/g, "");
    if (payload.name.length < 2) next.name = "Please enter your full name.";
    if (!EMAIL_RE.test(payload.email)) next.email = "Enter a valid email address.";
    if (digits.length < 10 || digits.length > 15) next.phone = "Enter a valid phone number (at least 10 digits).";
    if (!payload.type) next.type = "Please select a project type.";

    setErrors(next);
    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0];
      formEl.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        if (data?.fieldErrors) setErrors(data.fieldErrors);
        setSubmitError(data?.error || "Unable to validate your inquiry. Please try again.");
        return;
      }

      setSubmitted({
        referenceId: data.referenceId,
        whatsappUrl: data.whatsappUrl,
        mailtoUrl: data.mailtoUrl,
        summary: data.summary,
      });
    } catch {
      setSubmitError("Network connection error. Please check your connection or reach us directly by phone or WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  const dark = tone === "dark";
  const label = cn("mb-1.5 block text-[13px] font-semibold", dark ? "text-white" : "text-navy-950");
  const input = (err?: string) =>
    cn(
      "block w-full min-h-11 rounded-md border bg-white px-3.5 py-2.5 text-[15px] text-navy-950 placeholder:text-muted/70 transition-shadow outline-none",
      "focus:border-aqua-500 focus:ring-3 focus:ring-aqua-500/20",
      err ? "border-red-500" : "border-line",
    );
  const errText = cn("mt-1 text-xs font-medium", dark ? "text-red-300" : "text-red-600");

  if (submitted) {
    return (
      <div
        role="status"
        className={cn(
          "rounded-lg border p-6 sm:p-7",
          dark ? "border-white/15 bg-white/[0.06] text-white" : "border-aqua-200 bg-aqua-50/70 text-navy-950",
        )}
      >
        <div className="flex items-start gap-3">
          <CircleCheck aria-hidden className="mt-0.5 size-6 shrink-0 text-aqua-500" />
          <div>
            <p className={cn("font-display text-lg font-bold", dark ? "text-white" : "text-navy-950")}>
              Project Brief Prepared ({submitted.referenceId})
            </p>
            <p className={cn("mt-1 text-sm leading-relaxed", dark ? "text-white/80" : "text-body")}>
              Your details for <strong>{submitted.summary.typeLabel}</strong> are validated and ready to dispatch to our
              engineering desk. Choose your preferred channel below to send immediately:
            </p>
          </div>
        </div>

        <dl
          className={cn(
            "mt-5 grid gap-2 rounded-md border p-4 text-xs sm:grid-cols-2",
            dark ? "border-white/10 bg-navy-950/50 text-white/85" : "border-line bg-white text-body",
          )}
        >
          <div>
            <dt className="text-muted">Contact</dt>
            <dd className="font-semibold">{submitted.summary.name}</dd>
          </div>
          <div>
            <dt className="text-muted">Phone</dt>
            <dd className="font-semibold">{submitted.summary.phone}</dd>
          </div>
          <div>
            <dt className="text-muted">Email</dt>
            <dd className="truncate font-semibold">{submitted.summary.email}</dd>
          </div>
          <div>
            <dt className="text-muted">Location</dt>
            <dd className="font-semibold">{submitted.summary.location || "India (To be confirmed)"}</dd>
          </div>
        </dl>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <a
            href={submitted.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#128C7E] px-5 text-sm font-bold text-white transition-colors hover:bg-[#0f766a]"
          >
            <WhatsAppIcon className="size-4" /> Send via WhatsApp
          </a>
          <a
            href={submitted.mailtoUrl}
            className={cn(
              "inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md border px-5 text-sm font-semibold transition-colors",
              dark ? "border-white/30 text-white hover:bg-white/10" : "border-line bg-white text-navy-950 hover:bg-cloud",
            )}
          >
            <Mail aria-hidden className="size-4" /> Send via Email
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            setErrors({});
          }}
          className={cn(
            "mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold underline-offset-4 hover:underline",
            dark ? "text-aqua-300" : "text-aqua-700",
          )}
        >
          <RotateCcw aria-hidden className="size-3.5" /> Edit or submit another project inquiry
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-4" aria-label="Project consultation form">
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
        >
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0 text-red-600" />
          <span>{submitError}</span>
        </div>
      )}

      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            Full Name <span aria-hidden className="text-sun-600">*</span>
          </label>
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            placeholder="Your full name"
            className={input(errors.name)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id}-name-err` : undefined}
          />
          {errors.name && (
            <p id={`${id}-name-err`} className={errText}>
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${id}-company`} className={label}>
            Company / Organization
          </label>
          <input
            id={`${id}-company`}
            name="company"
            autoComplete="organization"
            placeholder="Resort, developer, or company name"
            className={input()}
          />
        </div>
      </div>

      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <div>
          <label htmlFor={`${id}-email`} className={label}>
            Email Address <span aria-hidden className="text-sun-600">*</span>
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            className={input(errors.email)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${id}-email-err` : undefined}
          />
          {errors.email && (
            <p id={`${id}-email-err`} className={errText}>
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${id}-phone`} className={label}>
            Phone / WhatsApp <span aria-hidden className="text-sun-600">*</span>
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            className={input(errors.phone)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${id}-phone-err` : undefined}
          />
          {errors.phone && (
            <p id={`${id}-phone-err`} className={errText}>
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <div>
          <label htmlFor={`${id}-location`} className={label}>
            Project Location
          </label>
          <input
            id={`${id}-location`}
            name="location"
            autoComplete="address-level2"
            placeholder="City, State"
            className={input()}
          />
        </div>

        <div>
          <label htmlFor={`${id}-type`} className={label}>
            Project Type <span aria-hidden className="text-sun-600">*</span>
          </label>
          <select
            id={`${id}-type`}
            name="type"
            ref={selectRef}
            defaultValue={defaultType}
            className={cn(
              input(errors.type),
              "cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23092D43%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_12px_center] bg-no-repeat pr-10",
            )}
            aria-invalid={!!errors.type}
            aria-describedby={errors.type ? `${id}-type-err` : undefined}
          >
            <option value="" disabled>
              Select project type
            </option>
            {projectTypes.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
          {errors.type && (
            <p id={`${id}-type-err`} className={errText}>
              {errors.type}
            </p>
          )}
        </div>
      </div>

      {!compact && (
        <>
          <div>
            <label htmlFor={`${id}-budget`} className={label}>
              Estimated Project Budget{" "}
              <span className={cn("font-normal", dark ? "text-white/60" : "text-muted")}>(optional)</span>
            </label>
            <select
              id={`${id}-budget`}
              name="budget"
              defaultValue=""
              className={cn(
                input(),
                "cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23092D43%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_12px_center] bg-no-repeat pr-10",
              )}
            >
              <option value="">Select estimated budget range (optional)</option>
              {projectBudgets.map((b) => (
                <option key={b.value} value={b.value}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${id}-req`} className={label}>
              Project Requirements
            </label>
            <textarea
              id={`${id}-req`}
              name="requirements"
              rows={3}
              placeholder="Land area (acres / sq ft), target attractions (wave pool, slides, lazy river), expected timeline…"
              className={cn(input(), "min-h-24 resize-y")}
            />
          </div>
        </>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-water group inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-bold disabled:cursor-not-allowed disabled:opacity-75"
      >
        {submitting ? (
          <>
            <Loader2 aria-hidden className="size-4 animate-spin" />
            Preparing Inquiry…
          </>
        ) : (
          <>
            Request a Project Consultation
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>

      <p className={cn("flex items-center justify-center gap-1.5 text-xs", dark ? "text-white/65" : "text-muted")}>
        <ShieldCheck aria-hidden className="size-4 shrink-0 text-aqua-500" />
        Confidential project review. Direct response from our engineering team.
      </p>
    </form>
  );
}
