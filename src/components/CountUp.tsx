"use client";

import { useEffect, useRef } from "react";

export function CountUp({
  target,
  duration = 1.4,
}: {
  target: number;
  duration?: number;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.textContent = target.toLocaleString("en-US");
      return;
    }

    let started = false;
    let rafId = 0;

    const io = new IntersectionObserver(
      (entries) => {
        if (started || !entries[0]?.isIntersecting) return;
        started = true;
        io.disconnect();

        const start = performance.now();
        const ms = duration * 1000;

        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / ms);
          // power4.out curve
          const eased = 1 - Math.pow(1 - p, 4);
          const val = Math.round(eased * target);
          el.textContent = val.toLocaleString("en-US");
          if (p < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            el.textContent = target.toLocaleString("en-US");
          }
        };
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [target, duration]);

  return <span ref={spanRef}>{target.toLocaleString("en-US")}</span>;
}
