"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * GSAP + ScrollTrigger orchestrator for the Antigravity homepage:
 * - Staggered hero entrance
 * - Weightless floating depth deck on desktop
 * - Subtle scroll parallax on backdrop media
 * - 0.1s domino staggered entrances on card grids
 * Automatically disabled when prefers-reduced-motion: reduce is active.
 */
export function AntigravityMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Hero staggered entrance
      const heroItems = gsap.utils.toArray<HTMLElement>("[data-ag-hero]");
      if (heroItems.length) {
        gsap.from(heroItems, {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      // Weightless hover-free vertical float on desktop spatial deck
      const floatEls = gsap.utils.toArray<HTMLElement>("[data-ag-float]");
      if (floatEls.length && window.innerWidth >= 1024) {
        floatEls.forEach((el, idx) => {
          gsap.to(el, {
            y: idx % 2 === 0 ? -8 : 6,
            duration: 3.4 + idx * 0.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });
      }

      // Background parallax on scroll
      const parallaxEls = gsap.utils.toArray<HTMLElement>("[data-ag-parallax]");
      parallaxEls.forEach((el) => {
        gsap.to(el, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      // 0.1s domino stagger on card grids & process timelines
      const staggerGroups = gsap.utils.toArray<HTMLElement>("[data-ag-stagger]");
      staggerGroups.forEach((group) => {
        const cards = group.querySelectorAll<HTMLElement>("[data-ag-card]");
        if (!cards.length) return;
        gsap.from(cards, {
          y: 26,
          rotateX: 5,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: group,
            start: "top 86%",
            once: true,
          },
        });
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return null;
}
