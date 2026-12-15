import type { Metadata } from "next";
import Link from "next/link";
import { SKYCUBE_DATA } from "@/data/products";
import { ProductSilhouetteSvg } from "@/components/ProductSilhouetteSvg";

export const metadata: Metadata = {
  title: "Skycube",
  description: SKYCUBE_DATA.subtitle,
};

export default function SkycubePage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Aerospace · 1U–3U CubeSat</p>
        <h1>{SKYCUBE_DATA.title}</h1>
        <div className="page-hero__rule" />
        <p className="page-hero__lead">{SKYCUBE_DATA.subtitle}</p>
      </section>

      <section className="band band--light" data-header-theme="light">
        <div className="split" data-reveal="">
          <div
            style={{
              padding: 40,
              background: "#0d0f12",
              border: "1px solid var(--rule)",
              display: "grid",
              placeItems: "center",
            }}
          >
            <ProductSilhouetteSvg
              variant="skycube"
              className="w-full max-w-[260px]"
            />
          </div>

          <div className="split__body">
            <p className="eyebrow">Space Access</p>
            <h2 className="band__heading">Empowering students through space.</h2>
            <p>{SKYCUBE_DATA.description}</p>
            <p>{SKYCUBE_DATA.closing}</p>
          </div>
        </div>

        <div className="tiles" data-reveal="">
          {SKYCUBE_DATA.features.map((feat) => (
            <article key={feat.title} className="tile">
              <div className="tile__bar" />
              <h3>{feat.title}</h3>
              <p>{feat.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="closer" data-reveal="">
          <h2>Let’s build together.</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            <Link
              href="/products/"
              className="btn-outline cursor-target"
              data-cursor-label="Products"
            >
              All products
            </Link>
            <Link
              href="/contact/"
              className="btn-primary cursor-target"
              data-cursor-label="Contact"
            >
              Explore Vayu ↗
            </Link>
            <Link
              href="/careers/"
              className="btn-outline cursor-target"
              data-cursor-label="Careers"
            >
              Join the team ↗
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
