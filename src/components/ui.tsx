import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import type { Img } from "@/lib/images";
import type { ComponentProps, ReactNode } from "react";

export function cn(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function Container({ className, ...p }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8", className)} {...p} />;
}

type BtnVariant = "primary" | "secondary" | "ghost" | "light" | "ghostDark";
const btnBase =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-[15px] font-semibold tracking-tight transition-all duration-200 cursor-pointer select-none active:scale-[0.985]";
const btnVariants: Record<BtnVariant, string> = {
  primary: "btn-water font-bold",
  secondary: "btn-water-navy",
  ghost: "btn-water-glass",
  ghostDark: "btn-water-glass-dark",
  light: "btn-water-glass-dark",
};

export function ButtonLink({
  href,
  variant = "primary",
  arrow = false,
  className,
  children,
  ...rest
}: { href: string; variant?: BtnVariant; arrow?: boolean; children: ReactNode } & Omit<
  ComponentProps<typeof Link>,
  "href"
>) {
  const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  const cls = cn(btnBase, btnVariants[variant], className);
  const inner = (
    <>
      {children}
      {arrow && (
        <span
          aria-hidden
          className={cn(
            "-mr-2 grid size-7 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5",
            variant === "primary" ? "bg-navy-950/12" : variant === "ghostDark" || variant === "light" ? "bg-aqua-500/12 text-aqua-700" : "bg-white/15",
          )}
        >
          <ArrowRight className="size-3.5" />
        </span>
      )}
    </>
  );
  if (external)
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}

export function Eyebrow({ children, tone = "aqua" }: { children: ReactNode; tone?: "aqua" | "light" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em]",
        tone === "aqua" ? "text-aqua-700" : "text-aqua-300",
      )}
    >
      <span aria-hidden className={cn("h-px w-6", tone === "aqua" ? "bg-aqua-500" : "bg-aqua-300")} />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "center" | "left";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      data-reveal
      className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}
    >
      {eyebrow && <Eyebrow tone={tone === "light" ? "light" : "aqua"}>{eyebrow}</Eyebrow>}
      <h2
        className={cn(
          "mt-3.5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.65rem]",
          tone === "light" ? "text-white" : "text-navy-950",
        )}
      >
        {title}
      </h2>
      {text && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-[17px]",
            align === "center" && "mx-auto max-w-2xl",
            tone === "light" ? "text-white/80" : "text-muted",
          )}
        >
          {text}
        </p>
      )}
    </div>
  );
}

export function CheckList({
  items,
  tone = "dark",
  cols = 2,
}: {
  items: readonly string[];
  tone?: "dark" | "light";
  cols?: 1 | 2 | 3;
}) {
  return (
    <ul
      className={cn(
        "grid gap-3",
        cols === 2 && "sm:grid-cols-2",
        cols === 3 && "sm:grid-cols-2 lg:grid-cols-3",
      )}
    >
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3">
          <span
            aria-hidden
            className={cn(
              "mt-0.5 grid size-5 shrink-0 place-items-center rounded-sm",
              tone === "light" ? "bg-aqua-400/20 text-aqua-300" : "bg-aqua-50 text-aqua-700",
            )}
          >
            <Check className="size-3.5" strokeWidth={2.75} />
          </span>
          <span className={cn("text-[15px] font-medium leading-snug", tone === "light" ? "text-white/90" : "text-navy-950")}>
            {t}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Framed architectural photo. Give it an aspect ratio or height via className. */
export function Photo({
  image,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  preload = false,
  zoom = false,
}: {
  image: Img;
  className?: string;
  sizes?: string;
  preload?: boolean;
  zoom?: boolean;
}) {
  return (
    <div className={cn("relative isolate overflow-hidden rounded-lg bg-navy-900", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        preload={preload}
        className={cn("object-cover", zoom && "transition-transform duration-700 group-hover:scale-[1.04]")}
      />
    </div>
  );
}

export function WaveDivider({ className, fill = "#fff", flip = false }: { className?: string; fill?: string; flip?: boolean }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 overflow-hidden leading-none", flip ? "top-0 rotate-180" : "bottom-0", className)}>
      <svg className="relative block h-[40px] w-[200%] animate-wave-slow sm:h-[64px]" viewBox="0 0 2880 100" preserveAspectRatio="none">
        <path
          fill={fill}
          d="M0 60c240-50 480-50 720 0s480 50 720 0 480-50 720 0 480 50 720 0v40H0z"
        />
      </svg>
    </div>
  );
}
