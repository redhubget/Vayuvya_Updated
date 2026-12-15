import Link from "next/link";
import { WindTunnelCinematic } from "@/components/WindTunnelCinematic";
import { CountUp } from "@/components/CountUp";
import { HOME_KPIS, PROOF_ITEMS } from "@/data/site";
import { ENGINE_PRODUCTS } from "@/data/products";

export default function HomePage() {
  return (
    <>
      <WindTunnelCinematic />

      <section
        id="beyond"
        className="about"
        data-header-theme="light"
        aria-labelledby="about-heading"
      >
        <div className="about__head" data-reveal="">
          <h2 id="about-heading">
            Advancing India’s technology <em>future.</em>
          </h2>
          <p className="about__lead">
            A private defence technology company building indigenous aerospace
            and propulsion systems: micro jet engines, satellite propulsion and
            autonomous aerial platforms.
          </p>
        </div>

        <dl className="stats" data-reveal="">
          {HOME_KPIS.map((kpi) => (
            <div key={kpi.label} className="stat cursor-target" data-cursor-label={kpi.unit}>
              <dt className="sr-only">{kpi.label}</dt>
              <dd className="stat__value">
                <CountUp target={kpi.target} />
                <small>{kpi.unit}</small>
              </dd>
              <p className="stat__label">{kpi.label}</p>
              <p className="stat__sub">{kpi.sub}</p>
            </div>
          ))}
        </dl>

        <div className="proof-strip" aria-label="Milestones">
          <ul className="proof-strip__track">
            {PROOF_ITEMS.map((item) => (
              <li key={item} className="proof-strip__item">
                {item}
              </li>
            ))}
          </ul>
          <ul className="proof-strip__track" aria-hidden="true">
            {PROOF_ITEMS.map((item) => (
              <li key={`dup-${item}`} className="proof-strip__item">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="about__foot" data-reveal="">
          <figure className="about__quote">
            <blockquote>
              “To provide reliable, innovative, and high-performance aerospace
              and propulsion solutions that support India’s defence and space
              ecosystems.”
            </blockquote>
            <figcaption>
              <cite>Our mission</cite>
            </figcaption>
          </figure>

          <a
            href="#propulsion"
            className="link-arrow cursor-target"
            data-cursor-label="Propulsion"
          >
            Explore propulsion <span aria-hidden="true">↘</span>
          </a>
        </div>
      </section>

      <section id="propulsion" className="propulsion">
        <div className="propulsion__intro" data-reveal="">
          <p className="eyebrow">Vayu Series</p>
          <h2>
            Built around <em>forward motion.</em>
          </h2>
          <p className="section-description">
            Compact turbojets for UAVs, tactical platforms and aerospace
            research.
          </p>
        </div>

        <div className="product-list" data-reveal="">
          {ENGINE_PRODUCTS.map((engine) => (
            <Link
              key={engine.slug}
              href={engine.href}
              className="cursor-target"
              data-cursor-label={engine.modelCode}
            >
              <span className="product-list__idx">{engine.index}</span>
              <div>
                <h3 className="product-list__title">{engine.name}</h3>
                <p className="product-list__meta" style={{ margin: 0 }}>
                  {engine.quickSummary}
                </p>
              </div>
              <span className="product-list__arrow" aria-hidden="true">
                ↗
              </span>
              <span className="product-rule" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
