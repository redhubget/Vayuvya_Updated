"use client";

import { useEffect, useRef } from "react";

export function TargetCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    const root = rootRef.current;
    const box = boxRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!root || !box || !dot || !label) return;

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let curW = 28;
    let curH = 28;
    let targetW = 28;
    let targetH = 28;
    let snapTarget: HTMLElement | null = null;
    let active = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!active) {
        active = true;
        curX = mouseX;
        curY = mouseY;
        root.classList.add("is-active");
      }

      const el = (e.target as HTMLElement | null)?.closest(
        ".cursor-target, a, button"
      ) as HTMLElement | null;

      if (el) {
        snapTarget = el;
        const text = el.getAttribute("data-cursor-label");
        if (text) {
          label.textContent = text;
          label.classList.add("is-visible");
        } else {
          label.classList.remove("is-visible");
        }
        const lightAncestor = el.closest(".about, .band--light, .site-header.is-light");
        root.style.setProperty(
          "--target-cursor-color",
          lightAncestor ? "#08090b" : "#ff5a1c"
        );
      } else {
        snapTarget = null;
        targetW = 26;
        targetH = 26;
        label.classList.remove("is-visible");
        const under = document.elementFromPoint(mouseX, mouseY);
        const lightAncestor = under?.closest(".about, .band--light, .site-header.is-light");
        root.style.setProperty(
          "--target-cursor-color",
          lightAncestor ? "#08090b" : "#ece8e1"
        );
      }
    };

    const onLeave = () => {
      active = false;
      root.classList.remove("is-active");
    };

    const animate = () => {
      let destX = mouseX;
      let destY = mouseY;

      if (snapTarget && document.contains(snapTarget)) {
        const rect = snapTarget.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && rect.width < 460 && rect.height < 240) {
          destX = rect.left + rect.width / 2;
          destY = rect.top + rect.height / 2;
          targetW = rect.width + 12;
          targetH = rect.height + 10;
        } else {
          targetW = 36;
          targetH = 36;
        }
      }

      curX += (destX - curX) * 0.22;
      curY += (destY - curY) * 0.22;
      curW += (targetW - curW) * 0.22;
      curH += (targetH - curH) * 0.22;

      box.style.width = `${curW.toFixed(1)}px`;
      box.style.height = `${curH.toFixed(1)}px`;
      box.style.transform = `translate3d(${(curX - curW / 2).toFixed(1)}px, ${(curY - curH / 2).toFixed(1)}px, 0)`;

      dot.style.transform = `translate3d(${(mouseX - 2).toFixed(1)}px, ${(mouseY - 2).toFixed(1)}px, 0)`;
      label.style.transform = `translate3d(${(curX + curW / 2 + 10).toFixed(1)}px, ${(curY - curH / 2 - 4).toFixed(1)}px, 0)`;

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={rootRef} className="target-cursor" aria-hidden="true">
      <div ref={boxRef} className="target-cursor__box">
        <span className="target-cursor__corner target-cursor__corner--tl" />
        <span className="target-cursor__corner target-cursor__corner--tr" />
        <span className="target-cursor__corner target-cursor__corner--bl" />
        <span className="target-cursor__corner target-cursor__corner--br" />
      </div>
      <span ref={dotRef} className="target-cursor__dot" />
      <span ref={labelRef} className="target-cursor__label" />
    </div>
  );
}
