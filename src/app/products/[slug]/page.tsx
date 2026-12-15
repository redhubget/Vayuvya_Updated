import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ENGINE_PRODUCTS } from "@/data/products";
import { EngineModelViewer } from "@/components/EngineModelViewer";
import { TestingVideoSection } from "@/components/TestingVideoSection";

export function generateStaticParams() {
  return ENGINE_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = ENGINE_PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.lead,
  };
}

export default async function EngineDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = ENGINE_PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const others = ENGINE_PRODUCTS.filter((p) => p.slug !== slug);

  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">
          {product.index} · {product.modelCode}
        </p>
        <h1>{product.name}</h1>
        <div className="page-hero__rule" />
        <p className="page-hero__lead">{product.lead}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 28 }}>
          <a
            href={product.datasheetUrl}
            download={product.datasheetFilename}
            className="btn-primary cursor-target"
            data-cursor-label="PDF"
          >
            Download Datasheet (PDF) ↓
          </a>
          <Link
            href={`/enquiry/?product=${product.slug}`}
            className="btn-outline cursor-target"
            data-cursor-label="Quote"
          >
            Request quote ↗
          </Link>
        </div>
      </section>

      <section className="band band--light" data-header-theme="light">
        <div className="split" data-reveal="">
          <div>
            <p className="eyebrow">Overview</p>
            <h2 className="band__heading">Engine architecture.</h2>
          </div>
          <div className="split__body">
            {product.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="figures" data-reveal="">
          <div className="tile">
            <div className="tile__bar" />
            <p className="eyebrow" style={{ marginBottom: 6 }}>
              Peak thrust
            </p>
            <div className="font-display" style={{ fontSize: 36, fontWeight: 800 }}>
              {product.thrustN} N
            </div>
          </div>
          <div className="tile">
            <div className="tile__bar" />
            <p className="eyebrow" style={{ marginBottom: 6 }}>
              Rated speed
            </p>
            <div className="font-display" style={{ fontSize: 36, fontWeight: 800 }}>
              {product.rpm.toLocaleString("en-US")} RPM
            </div>
          </div>
          <div className="tile">
            <div className="tile__bar" />
            <p className="eyebrow" style={{ marginBottom: 6 }}>
              Dry mass
            </p>
            <div className="font-display" style={{ fontSize: 36, fontWeight: 800 }}>
              {product.weightKg} kg
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <p className="eyebrow">3D CAD Inspection</p>
        <h2 className="band__heading" style={{ marginBottom: 32 }}>
          Inspect the{" "}
          <span
            style={{
              color: "transparent",
              WebkitTextStroke: "1.4px var(--bone)",
            }}
          >
            engine.
          </span>
        </h2>

        <EngineModelViewer
          modelUrl={`/models/vayu${product.slug.replace("n", "")}.glb`}
          modelCode={product.modelCode}
        />
      </section>

      <section className="band band--light" data-header-theme="light">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 20,
          }}
        >
          <div>
            <p className="eyebrow">Datasheet</p>
            <h2 className="band__heading" style={{ marginBottom: 0 }}>
              Technical specifications.
            </h2>
          </div>
          <a
            href={product.datasheetUrl}
            download={product.datasheetFilename}
            className="link-arrow cursor-target"
            data-cursor-label="PDF"
          >
            Download Datasheet (PDF) ↓
          </a>
        </div>

        <dl className="specs" data-reveal="">
          {product.specs.map((row) => (
            <div key={row.label} className="spec-row">
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>

        <div className="tiles" style={{ "--cols": 3, marginTop: 56 } as React.CSSProperties}>
          {product.highlights.map((h, i) => (
            <div key={h} className="tile">
              <div className="tile__bar" />
              <p className="eyebrow" style={{ marginBottom: 8 }}>
                0{i + 1} · Advantage
              </p>
              <p style={{ fontSize: 15, opacity: 0.9 }}>{h}</p>
            </div>
          ))}
        </div>
      </section>

      {product.testingVideo && (
        <TestingVideoSection
          video={product.testingVideo}
          modelCode={product.modelCode}
        />
      )}

      <section className="band band--graphite">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 24,
            marginBottom: others.length > 0 ? 28 : 0,
          }}
        >
          <div>
            <p className="eyebrow">
              {others.length > 0 ? "Series Lineup" : "Commercial & Integration"}
            </p>
            <h2 className="band__heading" style={{ margin: 0 }}>
              {others.length > 0
                ? "Explore other engines."
                : "Ready for your platform."}
            </h2>
          </div>
          <Link
            href={`/enquiry/?product=${product.slug}`}
            className="btn-primary cursor-target"
            data-cursor-label="Quote"
          >
            Request quote ↗
          </Link>
        </div>

        {others.length > 0 && (
          <div className="product-list">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={other.href}
                className="cursor-target"
                data-cursor-label={other.modelCode}
              >
                <span className="product-list__idx">{other.index}</span>
                <div>
                  <h3 className="product-list__title">{other.name}</h3>
                  <p className="product-list__meta" style={{ margin: 0 }}>
                    {other.quickSummary}
                  </p>
                </div>
                <span className="product-list__arrow" aria-hidden="true">
                  ↗
                </span>
                <span className="product-rule" aria-hidden="true" />
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
