"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Wrench, X } from "lucide-react";
import { cn } from "./ui";
import type { Img } from "@/lib/images";

export type ProjectSlot = { id: string; category: string; image: Img; title: string; scope: string };

/** Filterable photo grid of projects with a full-screen viewer. */
export function ProjectGallery({ categories, slots }: { categories: readonly string[]; slots: ProjectSlot[] }) {
  const [active, setActive] = useState<string>("All");
  const [viewing, setViewing] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const shown = active === "All" ? slots : slots.filter((s) => s.category === active);
  const current = viewing !== null ? shown[viewing] : null;

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (viewing !== null && !d.open) d.showModal();
    if (viewing === null && d.open) d.close();
  }, [viewing]);

  const step = (dir: 1 | -1) =>
    setViewing((v) => (v === null ? v : (v + dir + shown.length) % shown.length));

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
        {["All", ...categories].map((c) => {
          const on = c === active;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(c)}
              className={cn(
                "inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-semibold transition-all duration-200",
                on ? "btn-water" : "btn-water-glass-dark text-navy-900",
              )}
            >
              {c}
              <span
                className={cn(
                  "grid min-w-6 place-items-center rounded-full px-1.5 text-[11px] font-bold",
                  on ? "bg-navy-950/15" : "bg-aqua-500/12 text-aqua-700",
                )}
              >
                {c === "All" ? slots.length : slots.filter((s) => s.category === c).length}
              </span>
            </button>
          );
        })}
      </div>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {shown.map((p, i) => (
          <li key={p.id} className={cn(i % 5 === 0 && "lg:col-span-2")}>
            <button
              type="button"
              onClick={() => setViewing(i)}
              aria-label={`View photo: ${p.title}`}
              className="water-card group flex h-full min-h-[280px] w-full cursor-zoom-in flex-col items-start justify-end rounded-xl bg-navy-950 p-5 text-left text-white shadow-float sm:min-h-[320px] sm:p-6"
            >
              <Image
                src={p.image.src}
                alt={p.image.alt}
                fill
                sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                className="-z-20 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
              />
              <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
              <span aria-hidden className="water-rise" />
              <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-white ring-1 ring-white/25 backdrop-blur-md sm:left-6 sm:top-6">
                {p.category}
              </span>
              <span
                aria-hidden
                className="absolute right-5 top-5 grid size-9 place-items-center rounded-full bg-white/15 text-white opacity-0 ring-1 ring-white/25 backdrop-blur-md transition duration-300 group-hover:opacity-100 sm:right-6 sm:top-6"
              >
                <Expand className="size-4" />
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">{p.title}</span>
              <span className="mt-1.5 inline-flex items-center gap-1.5 text-[13px] font-medium text-aqua-300">
                <Wrench aria-hidden className="size-3.5" /> {p.scope}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current ? current.title : "Project photo"}
        onClose={() => setViewing(null)}
        onClick={(e) => e.target === e.currentTarget && setViewing(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-navy-950/90 backdrop:backdrop-blur-sm"
      >
        {current && (
          <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-10">
            <div className="pointer-events-auto relative h-[70dvh] w-full max-w-6xl">
              <Image
                key={current.id}
                src={current.image.src}
                alt={current.image.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="pointer-events-auto text-center text-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-aqua-300">
                {current.category} · {viewing! + 1} / {shown.length}
              </p>
              <p className="mt-1 font-display text-xl font-extrabold sm:text-2xl">{current.title}</p>
              <p className="mt-0.5 text-sm text-white/70">{current.scope}</p>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => setViewing(null)}
          aria-label="Close"
          className="absolute right-4 top-4 grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20 sm:right-6 sm:top-6"
        >
          <X className="size-5" />
        </button>
        {shown.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-aqua-500/40 sm:left-6 sm:size-12"
            >
              <ChevronLeft className="size-6" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-aqua-500/40 sm:right-6 sm:size-12"
            >
              <ChevronRight className="size-6" />
            </button>
          </>
        )}
      </dialog>
    </div>
  );
}
