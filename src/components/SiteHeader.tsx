"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_LINKS, SITE_META } from "@/data/site";
import { ENGINE_PRODUCTS } from "@/data/products";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [tucked, setTucked] = useState(false);
  const [lightMode, setLightMode] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const lastYRef = useRef(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openDropdown = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 150);
  };

  useEffect(() => {
    setDropdownOpen(false);
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Close Products dropdown on outside click
  useEffect(() => {
    if (!dropdownOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (
        target &&
        !dropdownRef.current?.contains(target) &&
        !groupRef.current?.contains(target)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [dropdownOpen]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      if (y > 160 && y > lastYRef.current + 6 && !dropdownOpen && !drawerOpen) {
        setTucked(true);
      } else if (y < lastYRef.current - 6 || y <= 80) {
        setTucked(false);
      }
      lastYRef.current = y;

      const lightSections = document.querySelectorAll<HTMLElement>(
        '[data-header-theme="light"], .band--light'
      );
      let isLight = false;
      const probeY = 44;
      lightSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          isLight = true;
        }
      });
      setLightMode(isLight);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [dropdownOpen, drawerOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isCurrent = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <>
      <header
        className={`site-header ${scrolled ? "is-scrolled" : ""} ${
          tucked ? "is-tucked" : ""
        } ${lightMode ? "is-light" : ""}`}
      >
        <Link
          href="/"
          className="site-logo cursor-target"
          data-cursor-label="Vayuvya"
          aria-label="Vayuvya Defense Home"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/vayuvya-defense-logo.svg"
            alt="Vayuvya Defense"
            width={164}
            height={82}
          />
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            if (item.href === "/products/") {
              return (
                <div
                  ref={groupRef}
                  key={item.href}
                  className="nav-products-group"
                  onMouseEnter={openDropdown}
                  onMouseLeave={scheduleCloseDropdown}
                >
                  <Link
                    href={item.href}
                    className={`site-nav__link cursor-target ${
                      isCurrent(item.href) ? "is-current" : ""
                    }`}
                    data-cursor-label={item.cursorLabel}
                    onFocus={openDropdown}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    className="nav-products-trigger cursor-target"
                    aria-label="Products menu"
                    aria-expanded={dropdownOpen}
                    aria-controls="products-dropdown"
                    data-cursor-label="Engines"
                    onClick={() => setDropdownOpen((v) => !v)}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2.5 4.5L6 8L9.5 4.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </button>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`site-nav__link cursor-target ${
                  isCurrent(item.href) ? "is-current" : ""
                }`}
                data-cursor-label={item.cursorLabel}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href="/contact/"
            className="nav-cta cursor-target"
            data-cursor-label="Contact"
          >
            Explore Vayu <span aria-hidden="true">↗</span>
          </Link>
        </nav>

        <div className="mobile-header-actions">
          <Link
            href="/contact/"
            className="mobile-cta cursor-target"
            data-cursor-label="Contact"
          >
            Explore Vayu <span aria-hidden="true">↗</span>
          </Link>
          <button
            type="button"
            className="menu-toggle cursor-target"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="site-menu"
            data-cursor-label="Menu"
            onClick={() => setDrawerOpen(true)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Desktop Products Mega Dropdown (opens on hover & keyboard focus) */}
      <div
        ref={dropdownRef}
        id="products-dropdown"
        className={`nav-dropdown ${dropdownOpen ? "is-open" : ""}`}
        aria-hidden={!dropdownOpen}
        onMouseEnter={openDropdown}
        onMouseLeave={scheduleCloseDropdown}
      >
        <div className="nav-dropdown__list">
          {ENGINE_PRODUCTS.map((engine) => (
            <Link
              key={engine.slug}
              href={engine.href}
              className="nav-dropdown__card cursor-target"
              data-cursor-label={engine.modelCode}
              onClick={() => setDropdownOpen(false)}
            >
              <div className="nav-dropdown__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/products/vayu${engine.slug.replace("n", "")}-square.webp`}
                  alt={engine.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>
              <div className="nav-dropdown__meta">
                <span className="nav-dropdown__name">{engine.name}</span>
                <span className="nav-dropdown__spec">
                  {engine.quickSummary}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile / Tablet Fullscreen Drawer */}
      <div
        id="site-menu"
        className={`site-menu ${drawerOpen ? "is-open" : ""}`}
        aria-hidden={!drawerOpen}
      >
        <button
          type="button"
          className="site-menu__close"
          onClick={() => setDrawerOpen(false)}
        >
          Close ✕
        </button>

        <ul className="site-menu__links">
          {[...NAV_LINKS, { label: "Explore Vayu", href: "/contact/" }].map(
            (link, i) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setDrawerOpen(false)}>
                  <span className="site-menu__idx">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{link.label}</span>
                </Link>
              </li>
            )
          )}
        </ul>

        <div className="site-menu__foot">
          <span>{SITE_META.location}</span>
          <span>{SITE_META.email}</span>
          <span>{SITE_META.phone}</span>
        </div>
      </div>
    </>
  );
}
