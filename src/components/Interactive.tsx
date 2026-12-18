"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, Phone, Quote, FileText } from "lucide-react";
import Link from "next/link";
import { cn } from "./ui";
import { site } from "@/lib/site";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.87 9.87 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

/** Adds .js to <html> and reveals [data-reveal] elements as they scroll in. Re-runs on route change. */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.classList.add("js");
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}

/** Sticky bottom action bar on mobile: the highest-converting pattern for service businesses in India. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgb(6_33_59/0.25)] backdrop-blur lg:hidden">
      <div className="grid grid-cols-3 gap-2">
        <a href={site.phoneHref} className="flex min-h-12 flex-col items-center justify-center rounded-xl text-[12px] font-semibold text-navy-900 active:bg-mist">
          <Phone aria-hidden className="mb-0.5 size-5" /> Call
        </a>
        <a
          href={site.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 flex-col items-center justify-center rounded-xl text-[12px] font-semibold text-[#128C7E] active:bg-mist"
        >
          <WhatsAppIcon className="mb-0.5 size-5" /> WhatsApp
        </a>
        <Link
          href="/contact"
          className="btn-water flex min-h-12 flex-col items-center justify-center text-[12px] font-bold"
        >
          <FileText aria-hidden className="mb-0.5 size-4" /> Discuss Project
        </Link>
      </div>
    </div>
  );
}

/** Floating WhatsApp button on desktop. */
export function FloatingWhatsApp() {
  return (
    <a
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-40 hidden size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform hover:scale-105 lg:grid"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}

type T = { quote: string; name: string; role: string; place: string; project: string };

export function TestimonialSlider({ items }: { items: T[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const scrollTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.children[i] as HTMLElement | undefined;
    if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const w = (el.children[0] as HTMLElement)?.offsetWidth || 1;
      setIndex(Math.round(el.scrollLeft / (w + 24)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div>
      <div
        ref={ref}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0"
        aria-roledescription="carousel"
        aria-label="Client testimonials"
      >
        {items.map((t, i) => (
          <figure
            key={i}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
            className="relative flex w-[86%] shrink-0 snap-start flex-col rounded-xl border border-line bg-white p-7 shadow-soft sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] lg:p-8"
          >
            <Quote aria-hidden className="size-9 fill-aqua-100 text-aqua-500" />
            <div className="mt-4 flex gap-0.5 text-sun-500" aria-label="5 out of 5">
              {Array.from({ length: 5 }).map((_, k) => (
                <svg key={k} viewBox="0 0 20 20" className="size-4 fill-current" aria-hidden>
                  <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
                </svg>
              ))}
            </div>
            <blockquote className="mt-4 flex-1 text-[17px] leading-relaxed text-ink">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
              <span aria-hidden className="grid size-11 place-items-center rounded-full bg-linear-to-br from-aqua-400 to-navy-700 font-display font-bold text-white">
                {t.name
                  .split(" ")
                  .map((w) => w[0])
                  .slice(0, 2)
                  .join("")}
              </span>
              <span>
                <span className="block font-display font-semibold text-ink">{t.name}</span>
                <span className="block text-sm text-muted">
                  {t.role} · {t.place}
                </span>
              </span>
              <span className="ml-auto hidden rounded-md bg-aqua-50 px-3 py-1 text-xs font-semibold text-aqua-700 sm:inline">
                {t.project}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => scrollTo(Math.max(0, index - 1))}
          aria-label="Previous testimonial"
          className="grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-white text-navy-900 transition-colors hover:border-navy-900"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div className="flex gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => scrollTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              aria-current={i === index}
              className="grid size-6 cursor-pointer place-items-center"
            >
              <span className={cn("block h-2 rounded-full transition-all", i === index ? "w-6 bg-aqua-500" : "w-2 bg-navy-900/20")} />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => scrollTo(Math.min(items.length - 1, index + 1))}
          aria-label="Next testimonial"
          className="grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-white text-navy-900 transition-colors hover:border-navy-900"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
