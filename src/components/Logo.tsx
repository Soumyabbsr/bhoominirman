import Image from "next/image";
import Link from "next/link";
import { cn } from "./ui";

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" aria-label="Bhoomi Nirman home" className={cn("group flex items-center gap-3", className)}>
      <Image
        src="/brand/logo-mark.png"
        alt=""
        width={112}
        height={112}
        preload
        className="size-12 shrink-0 object-contain drop-shadow-[0_4px_10px_rgba(8,184,196,0.35)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 sm:size-14"
      />
      <span className="whitespace-nowrap leading-none">
        <span
          className={cn(
            "block font-display text-[17px] font-extrabold tracking-tight sm:text-[19px]",
            tone === "dark" ? "text-navy-950" : "text-white",
          )}
        >
          BHOOMI NIRMAN
        </span>
        <span
          className={cn(
            "mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em]",
            tone === "dark" ? "text-aqua-700" : "text-aqua-300",
          )}
        >
          Builder &amp; Developers
        </span>
      </span>
    </Link>
  );
}
