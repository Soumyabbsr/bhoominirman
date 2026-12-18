"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "./ui";

/**
 * Interactive 3D perspective card container.
 * Applies subtle pointer-tracked rotateX/rotateY depth on desktop pointer devices,
 * keeping mobile touch scrolling smooth and reduced-motion static.
 */
export function SpatialCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-y * 5).toFixed(2);
    const ry = (x * 5).toFixed(2);
    el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  };

  const onMouseLeave = () => {
    if (ref.current) {
      ref.current.style.transform = "";
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={cn(
        "transition-transform duration-300 ease-out will-change-auto",
        className,
      )}
    >
      {children}
    </div>
  );
}
