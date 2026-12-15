"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __vayuvyaLenis?: Lenis;
  }
}

export function LenisScrollManager() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });
    window.__vayuvyaLenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Smoothly handle same-page #hash clicks
    const onHashClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector<HTMLElement>(hash);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target);
      }
    };
    document.addEventListener("click", onHashClick);

    return () => {
      document.removeEventListener("click", onHashClick);
      gsap.ticker.remove(tick);
      if (window.__vayuvyaLenis === lenis) {
        delete window.__vayuvyaLenis;
      }
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    if (!targets.length) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const revealVisibleOrPassed = () => {
      const vh = window.innerHeight || 900;
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh * 0.94) {
          el.classList.add("is-revealed");
        }
      });
    };

    // Reveal immediately visible elements on route mount
    const rafId = requestAnimationFrame(revealVisibleOrPassed);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((el) => io.observe(el));
    ScrollTrigger.refresh();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
