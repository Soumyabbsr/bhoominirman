"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CircleCheck, Loader2, Phone, ShieldCheck, X } from "lucide-react";
import { WhatsAppIcon } from "./Interactive";
import { cn } from "./ui";
import { img } from "@/lib/images";
import { site } from "@/lib/site";

/** Seconds of browsing before the pop-up may appear. */
const DELAY_SECONDS = 15;
/** The visitor must have scrolled this far, or opened a second page, so we know they are exploring. */
const EXPLORE_SCROLL_PX = 400;
const DISMISSED_KEY = "bn-enquiry-dismissed"; // sessionStorage: closed → not again this visit
const SENT_KEY = "bn-enquiry-sent"; // localStorage: submitted → not again for 30 days
const SENT_TTL_MS = 30 * 24 * 60 * 60 * 1000;

type Errors = Partial<Record<"name" | "phone", string>>;

function suppressed() {
  try {
    if (sessionStorage.getItem(DISMISSED_KEY)) return true;
    const sent = Number(localStorage.getItem(SENT_KEY) || 0);
    return sent > 0 && Date.now() - sent < SENT_TTL_MS;
  } catch {
    return false;
  }
}

export function EnquiryPopup() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstPath = useRef(pathname);
  const [explored, setExplored] = useState(false);
  const [timeUp, setTimeUp] = useState(false);
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const id = useId();

  // Timer starts once per visit (the layout persists across page changes).
  useEffect(() => {
    const t = window.setTimeout(() => setTimeUp(true), DELAY_SECONDS * 1000);
    return () => window.clearTimeout(t);
  }, []);

  // "Exploring" = scrolled down a bit, or moved to another page.
  useEffect(() => {
    if (pathname !== firstPath.current) setExplored(true);
    const onScroll = () => {
      if (window.scrollY > EXPLORE_SCROLL_PX) setExplored(true);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Open when both conditions are met, unless the visitor is busy or already enquired.
  useEffect(() => {
    if (!timeUp || !explored || open) return;
    if (pathname.startsWith("/contact") || suppressed()) return;

    const tryOpen = () => {
      const active = document.activeElement;
      const typing = active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement || active instanceof HTMLSelectElement;
      if (typing || document.querySelector("dialog[open]")) return false;
      setOpen(true);
      return true;
    };
    if (tryOpen()) return;
    const retry = window.setInterval(() => {
      if (tryOpen()) window.clearInterval(retry);
    }, 4000);
    return () => window.clearInterval(retry);
  }, [timeUp, explored, open, pathname]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  function close() {
    try {
      sessionStorage.setItem(DISMISSED_KEY, "1");
    } catch {}
    setOpen(false);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      source: "quick",
      name: String(fd.get("name") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      requirements: String(fd.get("requirements") || "").trim(),
    };

    const next: Errors = {};
    const digits = payload.phone.replace(/\D/g, "");
    if (payload.name.length < 2) next.name = "Please enter your name.";
    if (digits.length < 10 || digits.length > 15) next.phone = "Enter a valid number (at least 10 digits).";
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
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
        setSubmitError(data?.error || "Something went wrong. Please try again.");
        return;
      }
      setWhatsappUrl(data.whatsappUrl);
      try {
        localStorage.setItem(SENT_KEY, String(Date.now()));
      } catch {}
    } catch {
      setSubmitError("Network error. Please call or WhatsApp us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  const input = (err?: string) =>
    cn(
      "block w-full min-h-12 rounded-lg border bg-white px-3.5 py-2.5 text-[15px] text-navy-950 outline-none transition-shadow placeholder:text-muted/70",
      "focus:border-aqua-500 focus:ring-3 focus:ring-aqua-500/20",
      err ? "border-red-500" : "border-line",
    );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={`${id}-title`}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="enquiry-dialog m-auto w-[calc(100%-1.5rem)] max-w-3xl overflow-visible bg-transparent p-0 backdrop:bg-navy-950/70 backdrop:backdrop-blur-sm max-sm:mb-3 max-sm:mt-auto"
    >
      {open && (
        <div className="relative grid overflow-hidden rounded-xl bg-white shadow-float-lg sm:grid-cols-[0.9fr_1.1fr]">
          <button
            type="button"
            onClick={close}
            aria-label="Close enquiry form"
            className="absolute right-3 top-3 z-20 grid size-9 cursor-pointer place-items-center rounded-full bg-white/90 text-navy-950 shadow-soft ring-1 ring-line transition-colors hover:bg-aqua-50 hover:text-aqua-700"
          >
            <X className="size-4" />
          </button>

          {/* Photo panel */}
          <div className="relative isolate flex min-h-[120px] flex-col justify-end overflow-hidden bg-navy-950 p-5 text-white sm:min-h-full sm:p-7">
            <Image src={img.waterSlides.src} alt="" fill sizes="(min-width: 640px) 320px, 100vw" className="-z-20 object-cover" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950 via-navy-950/60 to-navy-950/10" />
            <span className="hidden text-[10.5px] font-bold uppercase tracking-[0.16em] text-aqua-300 sm:block">
              Free Consultation
            </span>
            <p className="font-display text-lg font-extrabold leading-snug sm:mt-2 sm:text-2xl">
              Planning a water park, pool or resort?
            </p>
            <ul className="mt-4 hidden space-y-2 text-[13px] text-white/85 sm:block">
              {["Layout planning for your land", "Detailed BOQ & estimate", "Projects across India"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CircleCheck aria-hidden className="size-4 shrink-0 text-aqua-300" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Form panel */}
          <div className="relative p-5 sm:p-7">
            <span aria-hidden className="absolute inset-x-5 top-0 h-1 rounded-b-full bg-linear-to-r from-aqua-500 via-aqua-300 to-sun-400 sm:inset-x-7" />

            {whatsappUrl ? (
              <div role="status" className="py-4 text-center sm:py-8">
                <span className="mx-auto grid size-14 place-items-center rounded-full bg-aqua-50 text-aqua-600 ring-1 ring-aqua-200">
                  <CircleCheck className="size-7" />
                </span>
                <h2 id={`${id}-title`} className="mt-4 text-xl font-extrabold text-navy-950">
                  Your enquiry is ready
                </h2>
                <p className="mt-2 text-sm text-muted">Tap below to send it to our team on WhatsApp.</p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 font-bold text-white shadow-float transition-transform hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="size-5" /> Send on WhatsApp
                </a>
                <a
                  href={site.phoneHref}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-aqua-700 hover:text-aqua-600"
                >
                  <Phone aria-hidden className="size-4" /> Or call {site.phoneDisplay}
                </a>
              </div>
            ) : (
              <>
                <h2 id={`${id}-title`} className="pr-10 text-xl font-extrabold text-navy-950 sm:text-2xl">
                  Get a Free Project Consultation
                </h2>
                <p className="mt-1 text-sm text-muted">Share your details and send them to our team in one tap.</p>

                <form noValidate onSubmit={onSubmit} className="mt-5 space-y-3.5">
                  <div>
                    <label htmlFor={`${id}-name`} className="mb-1.5 block text-[13px] font-semibold text-navy-950">
                      Name <span className="text-sun-600">*</span>
                    </label>
                    <input
                      id={`${id}-name`}
                      name="name"
                      autoComplete="name"
                      placeholder="Your name"
                      aria-invalid={!!errors.name}
                      className={input(errors.name)}
                    />
                    {errors.name && <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor={`${id}-phone`} className="mb-1.5 block text-[13px] font-semibold text-navy-950">
                      Phone / WhatsApp <span className="text-sun-600">*</span>
                    </label>
                    <input
                      id={`${id}-phone`}
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="+91 98XXX XXXXX"
                      aria-invalid={!!errors.phone}
                      className={input(errors.phone)}
                    />
                    {errors.phone && <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor={`${id}-req`} className="mb-1.5 block text-[13px] font-semibold text-navy-950">
                      Requirement <span className="font-normal text-muted">(optional)</span>
                    </label>
                    <textarea
                      id={`${id}-req`}
                      name="requirements"
                      rows={3}
                      placeholder="e.g. Water park on 3 acres, resort pool, villa…"
                      className={cn(input(), "min-h-20 resize-none")}
                    />
                  </div>

                  {submitError && <p className="text-sm font-medium text-red-600">{submitError}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-water group inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 px-6 text-[15px] font-bold disabled:cursor-not-allowed disabled:opacity-75"
                  >
                    {submitting ? (
                      <Loader2 aria-hidden className="size-4 animate-spin" />
                    ) : (
                      <>
                        Get Free Consultation
                        <span className="-mr-2 grid size-7 place-items-center rounded-full bg-navy-950/12 transition-transform duration-300 group-hover:translate-x-0.5">
                          <ArrowRight aria-hidden className="size-3.5" />
                        </span>
                      </>
                    )}
                  </button>
                  <p className="flex items-center justify-center gap-1.5 text-[11.5px] text-muted">
                    <ShieldCheck aria-hidden className="size-3.5 text-aqua-600" /> Your details are only used to contact you.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
