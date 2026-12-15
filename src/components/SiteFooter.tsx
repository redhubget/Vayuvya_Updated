"use client";

import Link from "next/link";
import { FOOTER_COLUMNS, SITE_META } from "@/data/site";

export function SiteFooter() {
  const scrollToTop = () => {
    const win = window as Window & {
      __vayuvyaLenis?: { scrollTo: (target: number) => void };
    };
    if (win.__vayuvyaLenis) {
      win.__vayuvyaLenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="site-footer">
      <div className="site-footer__backdrop" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/footer/test-rig-firing.webp"
          srcSet="/images/footer/test-rig-firing-sm.webp 768w, /images/footer/test-rig-firing.webp 1536w"
          width={1536}
          height={1024}
          sizes="100vw"
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>

      <button
        type="button"
        className="back-to-top cursor-target"
        data-cursor-label="Top"
        aria-label="Back to top"
        onClick={scrollToTop}
      >
        <svg
          className="back-to-top__arrow"
          viewBox="0 0 24 14"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M2 12L12 2l10 10" />
        </svg>
        <span className="back-to-top__label">Back to top</span>
      </button>

      <div className="site-footer__panel">
        <svg
          className="site-footer__art site-footer__art--side"
          viewBox="0 0 640 220"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M0 110H640" strokeDasharray="4 10" />
          <ellipse cx="44" cy="110" rx="16" ry="78" />
          <path d="M44 32H372M44 188H372" />
          <path d="M150 32V188M262 32V188M372 32V188" />
          <path d="M44 72C70 72 92 84 104 110C92 136 70 148 44 148" />
          <path d="M372 32C430 36 466 52 490 70M372 188C430 184 466 168 490 150" />
          <path d="M490 70L590 88M490 150L590 132" />
          <ellipse cx="590" cy="110" rx="7" ry="22" />
          <path d="M490 84L548 110L490 136" />
          <path d="M176 32V20H236V32M176 188V200H236V188" />
        </svg>

        <svg
          className="site-footer__art site-footer__art--front"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="100" cy="100" r="96" />
          <circle cx="100" cy="100" r="82" />
          <circle cx="100" cy="100" r="22" />
          <circle cx="100" cy="100" r="6" />
          <path d="M124.0 100.0Q151.5 107.2 172.3 129.2M121.6 110.4Q143.3 128.9 152.5 157.7M115.0 118.8Q126.4 144.8 122.2 174.8M105.3 123.4Q104.4 151.8 87.6 177.0M94.7 123.4Q81.5 148.6 55.4 164.0M85.0 118.8Q62.2 135.7 32.1 138.3M78.4 110.4Q50.5 115.8 22.2 105.1M76.0 100.0Q48.5 92.8 27.7 70.8M78.4 89.6Q56.7 71.1 47.5 42.3M85.0 81.2Q73.6 55.2 77.8 25.2M94.7 76.6Q95.6 48.2 112.4 23.0M105.3 76.6Q118.5 51.4 144.6 36.0M115.0 81.2Q137.8 64.3 167.9 61.7M121.6 89.6Q149.5 84.2 177.8 94.9" />
        </svg>

        <div className="site-footer__main">
          <Link
            href="/"
            className="site-footer__brand cursor-target"
            data-cursor-label="Home"
            aria-label="Vayuvya Defence home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/vayuvya-defense-logo.svg"
              width={600}
              height={300}
              alt="Vayuvya Defence"
            />
          </Link>

          <div className="site-footer__columns">
            <nav className="site-footer__nav" aria-label="Footer">
              <div className="site-footer__group">
                <h2 id="footer-quick-links" className="site-footer__heading">
                  Quick links
                </h2>
                <ul
                  aria-labelledby="footer-quick-links"
                  style={{ "--rows": 4 } as React.CSSProperties}
                >
                  {FOOTER_COLUMNS.quickLinks.map((item) => (
                    <li key={item.href}>
                      <Link className="site-footer__link" href={item.href}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="site-footer__group">
                <h2 id="footer-technology" className="site-footer__heading">
                  Technology
                </h2>
                <ul
                  aria-labelledby="footer-technology"
                  style={{ "--rows": 2 } as React.CSSProperties}
                >
                  {FOOTER_COLUMNS.technology.map((item) => (
                    <li key={item.href}>
                      <Link className="site-footer__link" href={item.href}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            <div className="site-footer__group">
              <h2 id="footer-contact" className="site-footer__heading">
                Contact
              </h2>
              <address
                className="site-footer__contact"
                style={{ "--rows": 3 } as React.CSSProperties}
              >
                <span>{SITE_META.location}</span>
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="site-footer__link"
                >
                  {SITE_META.email}
                </a>
                <a href="tel:+917019561885" className="site-footer__link">
                  {SITE_META.phone}
                </a>
              </address>
            </div>
          </div>
        </div>

        <div className="site-footer__pledge">
          <svg
            className="site-footer__flag"
            viewBox="0 0 900 600"
            role="img"
            aria-label="Flag of India"
          >
            <rect width="900" height="200" fill="#ff9933" />
            <rect y="200" width="900" height="200" fill="#ffffff" />
            <rect y="400" width="900" height="200" fill="#138808" />
            <g stroke="#000080" fill="none">
              <circle cx="450" cy="300" r="70" strokeWidth="9" />
              <path
                d="M450 300L520.0 300.0M450 300L517.6 318.1M450 300L510.6 335.0M450 300L499.5 349.5M450 300L485.0 360.6M450 300L468.1 367.6M450 300L450.0 370.0M450 300L431.9 367.6M450 300L415.0 360.6M450 300L400.5 349.5M450 300L389.4 335.0M450 300L382.4 318.1M450 300L380.0 300.0M450 300L382.4 281.9M450 300L389.4 265.0M450 300L400.5 250.5M450 300L415.0 239.4M450 300L431.9 232.4M450 300L450.0 230.0M450 300L468.1 232.4M450 300L485.0 239.4M450 300L499.5 250.5M450 300L510.6 265.0M450 300L517.6 281.9"
                strokeWidth="4"
              />
            </g>
            <circle cx="450" cy="300" r="13" fill="#000080" />
          </svg>
          <p>Supporting Atmanirbhar Bharat</p>
          <span className="site-footer__tricolour" aria-hidden="true" />
        </div>

        <div className="site-footer__base">
          <p className="site-footer__copy">
            © 2026 {SITE_META.companyName} All rights reserved.
          </p>
          <p className="site-footer__meta">
            <span>GSTIN: {SITE_META.gstin}</span>
            <span>CIN: {SITE_META.cin}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
