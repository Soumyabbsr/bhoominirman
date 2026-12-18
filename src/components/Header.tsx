"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "./ui";
import { nav, site } from "@/lib/site";
import { services, otherServices } from "@/lib/services";
import { WhatsAppIcon } from "./Interactive";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll + Escape to close
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMegaOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const transparentMode = isHome && !scrolled && !megaOpen;

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const closeMega = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 120);
  };

  const closeAllMenus = () => {
    setOpen(false);
    setMegaOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          "z-50 w-full transition-all duration-300",
          isHome ? "fixed inset-x-0 top-0" : "sticky top-0",
          transparentMode
            ? "border-b border-white/10 bg-navy-950/30 backdrop-blur-[2px]"
            : "border-b border-line bg-white/95 shadow-soft backdrop-blur-md",
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:h-20 lg:px-8">
          <Logo tone={transparentMode ? "light" : "dark"} />

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) =>
                "hasMenu" in item ? (
                  <li key={item.href} className="relative" onMouseEnter={openMega} onMouseLeave={closeMega}>
                    <button
                      type="button"
                      aria-expanded={megaOpen}
                      aria-controls="mega-services"
                      onClick={() => setMegaOpen((v) => !v)}
                      className={cn(
                        "flex cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-2 text-[15px] font-medium transition-colors",
                        transparentMode
                          ? isActive(item.href)
                            ? "text-aqua-300"
                            : "text-white/90 hover:text-white"
                          : isActive(item.href)
                            ? "text-aqua-700"
                            : "text-navy-950 hover:text-aqua-700",
                      )}
                    >
                      {item.label}
                      <ChevronDown aria-hidden className={cn("size-4 transition-transform", megaOpen && "rotate-180")} />
                    </button>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeAllMenus}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "relative inline-flex items-center rounded-md px-3.5 py-2 text-[15px] font-medium transition-colors",
                        transparentMode
                          ? isActive(item.href)
                            ? "text-aqua-300"
                            : "text-white/90 hover:text-white"
                          : isActive(item.href)
                            ? "text-aqua-700"
                            : "text-navy-950 hover:text-aqua-700",
                      )}
                    >
                      {item.label}
                      {isActive(item.href) && (
                        <span
                          aria-hidden
                          className={cn(
                            "absolute inset-x-3.5 -bottom-0.5 h-0.5",
                            transparentMode ? "bg-aqua-400" : "bg-aqua-500",
                          )}
                        />
                      )}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.phoneHref}
              className={cn(
                "hidden items-center gap-2 text-sm font-semibold transition-colors lg:inline-flex",
                transparentMode ? "text-white/90 hover:text-aqua-300" : "text-navy-900 hover:text-aqua-700",
              )}
            >
              <Phone aria-hidden className="size-4 text-aqua-500" />
              {site.phoneDisplay}
            </a>
            <Link
              href={isHome ? "#inquiry" : "/contact"}
              onClick={closeAllMenus}
              className="btn-water hidden min-h-11 items-center gap-2 whitespace-nowrap px-5 text-[14px] font-bold sm:inline-flex"
            >
              Discuss Your Project
              <ArrowRight aria-hidden className="size-4" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={cn(
                "grid size-11 cursor-pointer place-items-center rounded-md border transition-colors xl:hidden",
                transparentMode
                  ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                  : "border-line bg-white text-navy-950 hover:bg-cloud",
              )}
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>

        {/* Desktop mega menu */}
        <div
          id="mega-services"
          onMouseEnter={openMega}
          onMouseLeave={closeMega}
          className={cn(
            "absolute inset-x-0 top-full hidden border-t border-line bg-white shadow-lift transition-all duration-200 xl:block",
            megaOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
          )}
        >
          <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8">
            <div className="col-span-8 grid grid-cols-2 gap-2">
              {services.map((s) => {
                const Icon = s.icon;
                return (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    onClick={closeAllMenus}
                    className="group flex gap-4 rounded-lg p-3.5 transition-colors hover:bg-cloud"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-md bg-aqua-50 text-aqua-700 transition-colors group-hover:bg-aqua-500 group-hover:text-white">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <span>
                      <span className="flex items-center gap-2 font-display text-[15px] font-bold text-navy-950">
                        {s.menuLabel}
                        {s.featured && (
                          <span className="rounded bg-aqua-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-aqua-700">
                            Core
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted">{s.short}</span>
                    </span>
                  </Link>
                );
              })}
              {otherServices.map((s) => {
                const Icon = s.icon;
                return (
                  <Link
                    key={s.title}
                    href="/services#more"
                    onClick={closeAllMenus}
                    className="group flex gap-4 rounded-lg p-3.5 transition-colors hover:bg-cloud"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-md bg-cloud text-navy-900 transition-colors group-hover:bg-navy-900 group-hover:text-white">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <span>
                      <span className="block font-display text-[15px] font-bold text-navy-950">{s.title}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted">{s.short}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
            <div className="col-span-4 flex flex-col justify-between overflow-hidden rounded-lg bg-navy-950 p-7 text-white">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-aqua-300">
                  Turnkey Waterpark Solutions
                </p>
                <p className="mt-3 font-display text-xl font-bold leading-snug">
                  Get a feasibility layout &amp; BOQ estimate for your land.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  From compact resort splash zones to multi-acre waterparks, we engineer civil, hydraulic, and ride
                  installations nationwide.
                </p>
              </div>
              <Link
                href={isHome ? "#inquiry" : "/contact?service=water-park"}
                onClick={closeAllMenus}
                className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-sun-500 px-5 text-sm font-bold text-navy-950 transition-colors hover:bg-sun-400"
              >
                Discuss Your Project <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-navy-950/65 backdrop-blur-xs transition-opacity xl:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className={cn(
          "fixed inset-y-0 right-0 z-[70] flex w-full max-w-sm flex-col bg-white shadow-lift transition-transform duration-300 xl:hidden",
          open ? "translate-x-0" : "translate-x-full",
        )}
        inert={!open}
      >
        <div className="flex h-[72px] items-center justify-between border-b border-line px-5">
          <Logo />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="grid size-11 cursor-pointer place-items-center rounded-md border border-line text-navy-950"
          >
            <X className="size-5" />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-5">
          <ul className="space-y-1">
            {nav.map((item) =>
              "hasMenu" in item ? (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => setMobileServices((v) => !v)}
                    aria-expanded={mobileServices}
                    className="flex min-h-12 w-full cursor-pointer items-center justify-between rounded-md px-3 text-base font-bold text-navy-950 hover:bg-cloud"
                  >
                    {item.label}
                    <ChevronDown aria-hidden className={cn("size-5 transition-transform", mobileServices && "rotate-180")} />
                  </button>
                  <ul className={cn("ml-3 mt-1 space-y-1 border-l border-line pl-3", !mobileServices && "hidden")}>
                    <li>
                      <Link
                        href="/services"
                        onClick={closeAllMenus}
                        className="flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-aqua-700 hover:bg-cloud"
                      >
                        All Services
                      </Link>
                    </li>
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          onClick={closeAllMenus}
                          className="flex min-h-11 items-center rounded-md px-3 text-sm text-body hover:bg-cloud"
                        >
                          {s.menuLabel}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeAllMenus}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 items-center rounded-md px-3 text-base font-bold",
                      isActive(item.href) ? "bg-aqua-50 text-aqua-700" : "text-navy-950 hover:bg-cloud",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
            <li>
              <Link
                href="/careers"
                onClick={closeAllMenus}
                aria-current={isActive("/careers") ? "page" : undefined}
                className={cn(
                  "flex min-h-12 items-center rounded-md px-3 text-base font-bold",
                  isActive("/careers") ? "bg-aqua-50 text-aqua-700" : "text-navy-950 hover:bg-cloud",
                )}
              >
                Careers
              </Link>
            </li>
          </ul>
          <div className="mt-6 border-t border-line pt-5 text-xs text-muted">
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 py-2 text-navy-900">
              <Mail aria-hidden className="size-4 text-aqua-600" />
              {site.email}
            </a>
          </div>
        </nav>
        <div className="space-y-2.5 border-t border-line bg-cloud p-5">
          <Link
            href={isHome ? "#inquiry" : "/contact"}
            onClick={closeAllMenus}
            className="btn-water flex min-h-12 w-full items-center justify-center gap-2 font-bold"
          >
            Discuss Your Project <ArrowRight aria-hidden className="size-4" />
          </Link>
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={site.phoneHref}
              className="flex min-h-11 items-center justify-center gap-2 rounded-md border border-line bg-white text-sm font-semibold text-navy-950"
            >
              <Phone aria-hidden className="size-4 text-aqua-700" /> Call Now
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#128C7E] text-sm font-semibold text-white"
            >
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
