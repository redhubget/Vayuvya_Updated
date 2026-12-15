import type { Metadata } from "next";
import Link from "next/link";
import { SKYCUBE_DATA } from "@/data/products";
import { ProductsShowcase } from "@/components/ProductsShowcase";
import { ProductSilhouetteSvg } from "@/components/ProductSilhouetteSvg";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Indigenous micro turbojets in three thrust classes (100 N to 415 N) and Skycube satellite platforms.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Systems &amp; Platforms</p>
        <h1>Made in India. Built for the future.</h1>
        <div className="page-hero__rule" />
        <p className="page-hero__lead">
          Vayuvya Defence designs and manufactures cutting-edge aerospace and
          propulsion solutions. Our mission is to power India’s future with
          reliable, innovative, and efficient systems.
        </p>

        <div style={{ display: "flex", gap: 14, marginTop: 32, flexWrap: "wrap" }}>
          <a
            href="#propulsion"
            className="btn-primary cursor-target"
            data-cursor-label="Propulsion"
          >
            Propulsion ↓
          </a>
          <a
            href="#aerospace"
            className="btn-outline cursor-target"
            data-cursor-label="Aerospace"
          >
            Aerospace ↓
          </a>
        </div>
      </section>

      <ProductsShowcase />

      <section
        id="aerospace"
        className="band band--light"
        data-header-theme="light"
      >
        <div className="split" data-reveal="">
          <div>
            <p className="eyebrow">Aerospace</p>
            <h2 className="band__heading">Aerospace platforms.</h2>
            <p style={{ fontSize: 18, lineHeight: 1.6, color: "#343842" }}>
              Pioneering space technology solutions for satellites.
            </p>
            <div
              style={{
                marginTop: 28,
                padding: 28,
                background: "#0d0f12",
                border: "1px solid var(--rule)",
                display: "grid",
                placeItems: "center",
              }}
            >
              <ProductSilhouetteSvg
                variant="skycube"
                className="w-full max-w-[220px]"
              />
            </div>
          </div>

          <div className="split__body">
            <p className="eyebrow">1U–3U CubeSat</p>
            <h3
              className="font-display"
              style={{
                fontSize: "clamp(26px, 3vw, 40px)",
                fontWeight: 800,
                textTransform: "uppercase",
                margin: "0 0 12px",
              }}
            >
              {SKYCUBE_DATA.title}
            </h3>
            <p style={{ fontWeight: 600 }}>{SKYCUBE_DATA.subtitle}</p>
            <p>{SKYCUBE_DATA.description}</p>

            <div className="tiles" style={{ "--cols": 2 } as React.CSSProperties}>
              {SKYCUBE_DATA.features.map((feat) => (
                <div key={feat.title} className="tile">
                  <div className="tile__bar" />
                  <h3>{feat.title}</h3>
                  <p>{feat.description}</p>
                </div>
              ))}
            </div>

            <p style={{ marginTop: 28 }}>{SKYCUBE_DATA.closing}</p>
            <div style={{ marginTop: 24 }}>
              <Link
                href="/products/skycube/"
                className="link-arrow cursor-target"
                data-cursor-label="Skycube"
              >
                View details ↗
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="closer" data-reveal="">
          <h2>Let’s build together.</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            <Link
              href="/enquiry/"
              className="btn-primary cursor-target"
              data-cursor-label="Quote"
            >
              Product Enquiry ↗
            </Link>
            <Link
              href="/contact/"
              className="btn-outline cursor-target"
              data-cursor-label="Contact"
            >
              Explore Vayu ↗
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
