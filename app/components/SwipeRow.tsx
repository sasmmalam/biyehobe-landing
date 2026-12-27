"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Wraps one `.strip` list (a row that scrolls sideways) and shows people that
// there is more to see: the cut-off edge fades, and arrows + dots sit under the
// row. Everything disappears by itself when the row fits on the screen.

export default function SwipeRow({
  children,
  label,
  controlsClassName = "",
}: {
  /** Must contain exactly one element with class "strip" whose items are <li>. */
  children: React.ReactNode;
  /** What is in the row, for screen readers, e.g. "app screens". */
  label: string;
  controlsClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ count: 0, index: 0, atStart: true, atEnd: true });

  useEffect(() => {
    const strip = ref.current?.querySelector<HTMLElement>(".strip");
    if (!strip) return;
    const update = () => {
      const count = strip.querySelectorAll("li").length;
      const max = strip.scrollWidth - strip.clientWidth;
      // max <= 4: the row fits, so there is nothing to hint at.
      const atStart = max <= 4 || strip.scrollLeft <= 4;
      const atEnd = max <= 4 || strip.scrollLeft >= max - 4;
      const index = max <= 4 ? 0 : Math.round((strip.scrollLeft / max) * (count - 1));
      strip.dataset.more = atStart && atEnd ? "" : atStart ? "right" : atEnd ? "left" : "both";
      setState((s) =>
        s.count === count && s.index === index && s.atStart === atStart && s.atEnd === atEnd
          ? s
          : { count, index, atStart, atEnd }
      );
    };
    update();
    strip.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(strip);
    return () => {
      strip.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  const move = (dir: 1 | -1) => {
    const strip = ref.current?.querySelector<HTMLElement>(".strip");
    const items = strip?.querySelectorAll("li");
    if (!strip || !items || items.length < 2) return;
    const step = items[1].getBoundingClientRect().left - items[0].getBoundingClientRect().left;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    strip.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  const arrow = (dir: 1 | -1, disabled: boolean) => (
    <button
      type="button"
      onClick={() => move(dir)}
      disabled={disabled}
      aria-label={dir === 1 ? `Next: ${label}` : `Previous: ${label}`}
      className="w-11 h-11 rounded-full flex items-center justify-center transition-opacity hover:opacity-75 disabled:opacity-30 disabled:cursor-default"
      style={{ border: "1px solid var(--gold)", color: "var(--dark)" }}
    >
      {dir === 1 ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
    </button>
  );

  const fits = state.atStart && state.atEnd;

  return (
    <div ref={ref}>
      {children}
      {!fits && (
        <div className={`mb-6 flex items-center justify-center gap-5 ${controlsClassName}`}>
          {arrow(-1, state.atStart)}
          <div aria-hidden="true" className="flex items-center gap-2">
            {Array.from({ length: state.count }, (_, i) => (
              <span
                key={i}
                className="h-2 rounded-full transition-all"
                style={{
                  width: i === state.index ? "20px" : "8px",
                  backgroundColor: i === state.index ? "var(--gold)" : "rgba(13,31,26,0.25)",
                }}
              />
            ))}
          </div>
          {arrow(1, state.atEnd)}
        </div>
      )}
    </div>
  );
}
