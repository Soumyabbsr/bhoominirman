"use client";

import Image from "next/image";
import { useState } from "react";
import { MapPin } from "lucide-react";
import { cn } from "./ui";
import type { Img } from "@/lib/images";

export type ProjectSlot = { id: string; category: string; image: Img };

/** Filterable photo grid of project slots. */
export function ProjectGallery({ categories, slots }: { categories: readonly string[]; slots: ProjectSlot[] }) {
  const [active, setActive] = useState<string>("All");
  const shown = active === "All" ? slots : slots.filter((s) => s.category === active);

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
          <li key={p.id} className={cn(active === "All" && i % 5 === 0 && "lg:col-span-2")}>
            <article className="water-card group flex h-full min-h-[300px] flex-col justify-end rounded-xl bg-navy-950 p-5 text-white shadow-float sm:min-h-[340px] sm:p-6">
              <Image
                src={p.image.src}
                alt={p.image.alt}
                fill
                sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                className="-z-20 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
              />
              <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950/90 via-navy-950/25 to-transparent" />
              <span aria-hidden className="water-rise" />
              <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-white ring-1 ring-white/25 backdrop-blur-md sm:left-6 sm:top-6">
                {p.category}
              </span>
              <h2 className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">Project name</h2>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-[13px] font-medium text-aqua-300">
                <MapPin aria-hidden className="size-3.5" /> Location · Scope of work
              </p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
