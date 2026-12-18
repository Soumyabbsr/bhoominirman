"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { heroSlides, heroVideo } from "@/lib/images";
import { site } from "@/lib/site";

export function HeroSlider() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !heroVideo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.pause();
      return;
    }
    el.muted = true;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Browser blocked autoplay; poster remains visible cleanly
      });
    }
  }, []);

  const showVideo = Boolean(heroVideo) && !videoFailed;

  return (
    <section
      aria-label="Bhoomi Nirman Waterpark Engineering"
      className="relative isolate flex min-h-[520px] w-full flex-col justify-end overflow-hidden bg-navy-950 pt-24 pb-12 sm:min-h-[600px] sm:pt-28 sm:pb-14 lg:min-h-[82svh] lg:max-h-[780px] lg:pb-16"
    >
      {/* Full-bleed crystal-clear video (no full-screen tint or blur) */}
      {showVideo ? (
        <video
          ref={videoRef}
          className="absolute inset-0 -z-20 size-full object-cover object-center"
          src={heroVideo}
          poster={heroSlides[0].image.src}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          onError={() => setVideoFailed(true)}
        />
      ) : (
        <Image
          src={heroSlides[0].image.src}
          alt={heroSlides[0].image.alt}
          fill
          sizes="100vw"
          preload
          fetchPriority="high"
          className="-z-20 object-cover object-center"
        />
      )}

      {/* Subtle top edge for transparent navbar + minimal bottom edge only for text legibility */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-28 bg-linear-to-b from-navy-950/45 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[55%] bg-linear-to-t from-navy-950/80 via-navy-950/35 to-transparent"
      />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-xl [text-shadow:0_2px_12px_rgb(6_30_43/0.55)]">
          <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-aqua-300 sm:text-[11px]">
            <span aria-hidden className="h-px w-5 bg-aqua-400" />
            {site.name} · {site.serviceArea}
          </p>

          <h1 className="mt-2.5 font-display text-[1.45rem] font-extrabold leading-[1.14] tracking-[-0.02em] text-white sm:text-[2rem] lg:text-[2.35rem]">
            Engineering Waterparks.
            <span className="mt-0.5 block text-white/95">
              Creating <span className="text-aqua-300">Extraordinary</span> Destinations.
            </span>
          </h1>

          <p className="mt-2.5 max-w-md text-[13px] leading-relaxed text-white/90 sm:text-[14.5px]">
            Master planning, wave pools, water slides, and turnkey aquatic construction across India.
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5 [text-shadow:none]">
            <Link
              href="#inquiry"
              className="btn-water group inline-flex min-h-11 w-full items-center justify-center gap-2.5 px-6 py-2.5 text-sm font-bold sm:w-auto"
            >
              <span>Discuss Your Project</span>
              <span className="grid size-6 place-items-center rounded-full bg-navy-950/12 transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight aria-hidden className="size-3.5" />
              </span>
            </Link>
            <Link
              href="#services"
              className="btn-water-glass inline-flex min-h-11 w-full items-center justify-center px-6 py-2.5 text-sm font-semibold sm:w-auto"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
