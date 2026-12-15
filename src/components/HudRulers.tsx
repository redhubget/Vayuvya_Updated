"use client";

import { useEffect, useRef } from "react";

export function HudRulers() {
  const yMarkRef = useRef<HTMLSpanElement>(null);
  const xMarkRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const updateScroll = () => {
      const yMark = yMarkRef.current;
      if (!yMark) return;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      const travel = window.innerHeight - 24;
      yMark.style.transform = `translateY(${(pct * travel).toFixed(1)}px)`;
    };

    const updatePointer = (e: MouseEvent) => {
      const xMark = xMarkRef.current;
      if (!xMark) return;
      const x = Math.max(22, Math.min(window.innerWidth, e.clientX)) - 22;
      xMark.style.transform = `translateX(${x.toFixed(1)}px)`;
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    window.addEventListener("mousemove", updatePointer, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("mousemove", updatePointer);
    };
  }, []);

  return (
    <>
      <div className="ruler ruler--y" aria-hidden="true">
        <span ref={yMarkRef} className="ruler__mark" />
      </div>
      <div className="ruler ruler--x" aria-hidden="true">
        <span ref={xMarkRef} className="ruler__mark" />
      </div>
    </>
  );
}
