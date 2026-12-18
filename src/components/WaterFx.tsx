import { cn } from "./ui";

/** Layered wave edge used to blend one section into the next. `fill` is the colour of the section it belongs to. */
export function WaveEdge({
  fill,
  position = "top",
  className,
}: {
  fill: string;
  position?: "top" | "bottom";
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-0 z-10 h-8 overflow-hidden leading-none sm:h-12 lg:h-14",
        position === "top" ? "top-0 -translate-y-[calc(100%-1px)]" : "bottom-0 translate-y-[calc(100%-1px)] rotate-180",
        className,
      )}
    >
      <svg className="absolute bottom-0 h-full w-[200%] animate-wave-slow" viewBox="0 0 2880 80" preserveAspectRatio="none">
        <path fill="#08B8C4" fillOpacity="0.35" d="M0 34c240-34 480-34 720 0s480 34 720 0 480-34 720 0 480 34 720 0v46H0z" />
      </svg>
      <svg className="absolute bottom-0 h-full w-[200%] animate-wave" viewBox="0 0 2880 80" preserveAspectRatio="none">
        <path fill={fill} d="M0 50c240-26 480-26 720 0s480 26 720 0 480-26 720 0 480 26 720 0v30H0z" />
      </svg>
    </div>
  );
}

const BUBBLES = [
  { left: "6%", size: 10, delay: "0s", dur: "11s" },
  { left: "14%", size: 6, delay: "3s", dur: "9s" },
  { left: "27%", size: 14, delay: "6s", dur: "13s" },
  { left: "41%", size: 7, delay: "1.5s", dur: "10s" },
  { left: "58%", size: 11, delay: "4.5s", dur: "12s" },
  { left: "69%", size: 5, delay: "7s", dur: "8s" },
  { left: "81%", size: 13, delay: "2s", dur: "14s" },
  { left: "92%", size: 8, delay: "5s", dur: "10s" },
];

/** Slow rising bubbles for deep-water sections. Decorative only. */
export function Bubbles({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {BUBBLES.map((b, i) => (
        <span
          key={i}
          className="bubble"
          style={{ left: b.left, width: b.size, height: b.size, animationDelay: b.delay, animationDuration: b.dur }}
        />
      ))}
    </div>
  );
}
