"use client";

import { useEffect, useState } from "react";

export function PreFlightLoader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    // Respect reduced motion for fast exit
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setProgress(100);
      const t = setTimeout(() => {
        setDone(true);
        setTimeout(() => setMounted(false), 450);
      }, 150);
      return () => clearTimeout(t);
    }

    let rafId = 0;
    const start = performance.now();
    const duration = 950;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Ease out cubic for realistic telemetry spool-up
      const eased = 1 - Math.pow(1 - t, 2.4);
      const pct = Math.round(eased * 100);
      setProgress(pct);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          setTimeout(() => setMounted(false), 550);
        }, 140);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  if (!mounted) return null;

  const pNorm = progress / 100;
  const statusText =
    pNorm < 0.34
      ? "Systems check"
      : pNorm < 0.7
        ? "Spooling up"
        : "Pre-flight complete";

  return (
    <div
      className={`vayuvya-loader ${done ? "is-done" : ""}`}
      aria-label="Vayuvya Defense. Loading website."
      role="status"
      aria-live="polite"
      style={{ "--p": pNorm } as React.CSSProperties}
    >
      <span className="vayuvya-loader__corner vayuvya-loader__corner--tl" />
      <span className="vayuvya-loader__corner vayuvya-loader__corner--tr" />
      <span className="vayuvya-loader__corner vayuvya-loader__corner--bl" />
      <span className="vayuvya-loader__corner vayuvya-loader__corner--br" />

      <div className="vayuvya-loader__inner">
        <div className="vayuvya-loader__emblem">
          <svg
            className="vayuvya-loader__halo"
            viewBox="0 0 200 200"
            aria-hidden="true"
          >
            <circle
              className="vayuvya-loader__ring"
              cx="100"
              cy="100"
              r="99.5"
              pathLength="1"
            />
            <circle
              className="vayuvya-loader__ring vayuvya-loader__ring--inner"
              cx="100"
              cy="100"
              r="91"
              pathLength="1"
            />
            <g className="vayuvya-loader__bezel">
              <circle
                className="vayuvya-loader__ticks"
                cx="100"
                cy="100"
                r="96"
                strokeDasharray="0.32 4.707"
              />
              <circle
                className="vayuvya-loader__ticks vayuvya-loader__ticks--major"
                cx="100"
                cy="100"
                r="95"
                strokeDasharray="0.5 49.242"
              />
            </g>
          </svg>
          <span className="vayuvya-loader__orbit" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="vayuvya-loader__logo"
            src="/images/vayuvya-defense-logo-animated.svg"
            width={1774}
            height={887}
            alt=""
            fetchPriority="high"
          />
        </div>

        <div className="vayuvya-loader__telemetry">
          <div className="vayuvya-loader__row">
            <span>{statusText}</span>
            <span className="vayuvya-loader__pct">
              {String(progress).padStart(3, "0")}%
            </span>
          </div>
          <div className="vayuvya-loader__track">
            <div className="vayuvya-loader__fill" />
          </div>
        </div>
      </div>

      <div className="vayuvya-loader__footer">
        Aerospace &nbsp; / &nbsp; Defence &nbsp; / &nbsp; Beyond
      </div>
    </div>
  );
}
