import type { Metadata } from "next";
import Link from "next/link";
import { ABOUT_DATA } from "@/data/pages";
import { TeamIndex } from "@/components/TeamIndex";

export const metadata: Metadata = {
  title: "About us",
  description: ABOUT_DATA.heroLead,
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Vayuvya Defence</p>
        <h1>{ABOUT_DATA.heroTitle}</h1>
        <div className="page-hero__rule" />
        <p className="page-hero__lead">{ABOUT_DATA.heroLead}</p>
      </section>

      <section className="band band--light" data-header-theme="light">
        <div className="split" data-reveal="">
          <div>
            <p className="eyebrow">Identity</p>
            <h2 className="band__heading">{ABOUT_DATA.whoWeAreHeading}</h2>
          </div>
          <div className="split__body">
            {ABOUT_DATA.whoWeAreCopy.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <p className="eyebrow">Purpose</p>
        <h2 className="band__heading">Mission &amp; Vision.</h2>
        <div className="statements" data-reveal="">
          <div className="statement">
            <p className="eyebrow">{ABOUT_DATA.mission.label}</p>
            <blockquote>“{ABOUT_DATA.mission.text}”</blockquote>
          </div>
          <div className="statement">
            <p className="eyebrow">{ABOUT_DATA.vision.label}</p>
            <blockquote>“{ABOUT_DATA.vision.text}”</blockquote>
          </div>
        </div>
      </section>

      <section className="band band--light" data-header-theme="light">
        <p className="eyebrow">Principles</p>
        <h2 className="band__heading">Core values.</h2>
        <div className="tiles" data-reveal="">
          {ABOUT_DATA.coreValues.map((val) => (
            <article key={val.title} className="tile">
              <div className="tile__bar" />
              <h3>{val.title}</h3>
              <p>{val.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band band--light" data-header-theme="light">
        <div className="split" data-reveal="">
          <div>
            <p className="eyebrow">Ecosystem</p>
            <h2 className="band__heading">Strategic alignment.</h2>
          </div>
          <div className="split__body">
            <p>{ABOUT_DATA.strategicAlignment.lead}</p>
          </div>
        </div>

        <div className="marks" data-reveal="">
          {ABOUT_DATA.strategicAlignment.marks.map((mark) => (
            <div
              key={mark.code}
              className="mark-card cursor-target"
              data-cursor-label={mark.code}
            >
              <div className="mark-card__code">{mark.code}</div>
              <div className="mark-card__label">{mark.label}</div>
            </div>
          ))}
        </div>
      </section>

      <TeamIndex />

      <section className="band">
        <div className="closer" data-reveal="">
          <h2>Let’s build together.</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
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
