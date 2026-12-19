"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "./ui";

export type SelectOption = { value: string; label: string };

/**
 * Custom, fully styled dropdown that still submits like a native field:
 * a hidden input carries `name`/`value` so FormData keeps working.
 */
export function Select({
  id,
  name,
  options,
  placeholder,
  value,
  onChange,
  invalid,
  describedBy,
  className,
}: {
  id: string;
  name: string;
  options: readonly SelectOption[];
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
  describedBy?: string;
  className?: string;
}) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [dropUp, setDropUp] = useState(false);
  const [active, setActive] = useState(-1);
  const typeahead = useRef({ text: "", at: 0 });

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : null;

  function openList(startAt?: number) {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      const below = window.innerHeight - rect.bottom;
      setDropUp(below < 300 && rect.top > below);
    }
    setActive(startAt ?? (selectedIndex >= 0 ? selectedIndex : 0));
    setOpen(true);
  }

  function close(focusButton = true) {
    setOpen(false);
    if (focusButton) buttonRef.current?.focus();
  }

  function choose(i: number) {
    const opt = options[i];
    if (opt) onChange(opt.value);
    close();
  }

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Keep the active option in view.
  useEffect(() => {
    if (!open || active < 0) return;
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    const last = options.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) openList();
        else setActive((a) => Math.min(last, a + 1));
        return;
      case "ArrowUp":
        e.preventDefault();
        if (!open) openList();
        else setActive((a) => Math.max(0, a - 1));
        return;
      case "Home":
        if (open) {
          e.preventDefault();
          setActive(0);
        }
        return;
      case "End":
        if (open) {
          e.preventDefault();
          setActive(last);
        }
        return;
      case "Enter":
      case " ":
        e.preventDefault();
        if (open) choose(active);
        else openList();
        return;
      case "Escape":
        if (open) {
          e.preventDefault();
          close();
        }
        return;
      case "Tab":
        if (open) setOpen(false);
        return;
    }
    // Type-ahead: jump to the first option starting with the typed letters.
    if (e.key.length === 1 && /\S/.test(e.key)) {
      const now = Date.now();
      const t = typeahead.current;
      t.text = now - t.at > 700 ? e.key.toLowerCase() : t.text + e.key.toLowerCase();
      t.at = now;
      const hit = options.findIndex((o) => o.label.toLowerCase().startsWith(t.text));
      if (hit >= 0) {
        if (open) setActive(hit);
        else onChange(options[hit].value);
      }
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? close() : openList())}
        onKeyDown={onKeyDown}
        className={cn(
          className,
          "flex cursor-pointer items-center justify-between gap-3 text-left",
          open && "border-aqua-500 ring-3 ring-aqua-500/20",
          !open && "hover:border-aqua-400",
        )}
      >
        <span className={cn("truncate", !selected && "text-muted/80")}>{selected ? selected.label : placeholder}</span>
        <span
          aria-hidden
          className={cn(
            "grid size-6 shrink-0 place-items-center rounded-full transition duration-200",
            open ? "rotate-180 bg-aqua-500 text-white" : "bg-aqua-50 text-aqua-600",
          )}
        >
          <ChevronDown className="size-4" />
        </span>
      </button>
      <input type="hidden" name={name} value={value} />

      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        aria-labelledby={id}
        tabIndex={-1}
        className={cn(
          "absolute inset-x-0 z-40 max-h-72 overflow-auto overscroll-contain rounded-xl border border-aqua-100 bg-white p-1.5",
          "shadow-[0_24px_48px_-16px_rgb(6_30_43/0.35),0_0_0_1px_rgb(8_184_196/0.06)]",
          "origin-top transition duration-200 ease-out",
          dropUp ? "bottom-full mb-2 origin-bottom" : "top-full mt-2",
          open ? "visible scale-100 opacity-100" : "invisible pointer-events-none scale-95 opacity-0",
        )}
      >
        {options.map((o, i) => {
          const isSel = o.value === value;
          const isActive = i === active;
          return (
            <li
              key={o.value}
              id={`${listId}-${i}`}
              data-index={i}
              role="option"
              aria-selected={isSel}
              onPointerEnter={() => setActive(i)}
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-[14.5px] transition-colors",
                isActive ? "bg-aqua-50 text-navy-950" : "text-body",
                isSel && "font-semibold text-aqua-700",
              )}
            >
              <span className="flex items-center gap-2.5">
                <span
                  aria-hidden
                  className={cn(
                    "size-1.5 shrink-0 rounded-full transition-colors",
                    isSel ? "bg-aqua-500" : isActive ? "bg-aqua-300" : "bg-line",
                  )}
                />
                {o.label}
              </span>
              {isSel && <Check aria-hidden className="size-4 shrink-0 text-aqua-500" />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
