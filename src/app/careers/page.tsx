import type { Metadata } from "next";
import { CAREERS_DATA } from "@/data/pages";
import { SITE_META } from "@/data/site";

export const metadata: Metadata = {
  title: "Career",
  description: CAREERS_DATA.heroLead,
};

export default function CareersPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Careers at Vayuvya</p>
        <h1>{CAREERS_DATA.heroTitle}</h1>
        <div className="page-hero__rule" />
        <p className="page-hero__lead">{CAREERS_DATA.heroLead}</p>
      </section>

      <section className="band band--light" data-header-theme="light">
        <div className="split" data-reveal="">
          <div>
            <p className="eyebrow">Culture</p>
            <h2 className="band__heading">Work with us.</h2>
          </div>
          <div className="split__body">
            {CAREERS_DATA.workWithUs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="tiles" data-reveal="">
          {CAREERS_DATA.benefits.map((benefit, i) => (
            <div key={benefit} className="tile">
              <div className="tile__bar" />
              <p className="eyebrow" style={{ marginBottom: 8 }}>
                0{i + 1} · Why join us
              </p>
              <h3>{benefit}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="band band--light" data-header-theme="light">
        <p className="eyebrow">Open Positions</p>
        <h2 className="band__heading">Engineering roles.</h2>

        <div className="roles" data-reveal="">
          {CAREERS_DATA.engineeringRoles.map((role) => (
            <div key={role.title} className="role">
              <a
                href={`mailto:${SITE_META.careersEmail}?subject=${encodeURIComponent(
                  `Application: ${role.title}`
                )}`}
                className="cursor-target"
                data-cursor-label="Apply"
              >
                <div>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: "clamp(19px, 2vw, 28px)",
                      fontWeight: 700,
                      margin: "0 0 6px",
                    }}
                  >
                    {role.title}
                  </h3>
                  <p
                    className="font-tech"
                    style={{
                      fontSize: 12,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "#555962",
                      margin: "0 0 6px",
                    }}
                  >
                    {role.location}
                  </p>
                  <p style={{ margin: 0, fontSize: 14, color: "#3b3f47" }}>
                    {role.focus}
                  </p>
                </div>
                <span
                  className="font-tech"
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}
                >
                  Apply ↗
                </span>
              </a>
            </div>
          ))}
        </div>

        <p className="eyebrow" style={{ marginTop: 64 }}>
          Operations &amp; Program Management
        </p>
        <h2 className="band__heading">Support roles.</h2>

        <div className="roles" data-reveal="">
          {CAREERS_DATA.supportRoles.map((role) => (
            <div key={role.title} className="role">
              <a
                href={`mailto:${SITE_META.careersEmail}?subject=${encodeURIComponent(
                  `Application: ${role.title}`
                )}`}
                className="cursor-target"
                data-cursor-label="Apply"
              >
                <div>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: "clamp(19px, 2vw, 28px)",
                      fontWeight: 700,
                      margin: "0 0 6px",
                    }}
                  >
                    {role.title}
                  </h3>
                  <p
                    className="font-tech"
                    style={{
                      fontSize: 12,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "#555962",
                      margin: "0 0 6px",
                    }}
                  >
                    {role.location}
                  </p>
                  <p style={{ margin: 0, fontSize: 14, color: "#3b3f47" }}>
                    {role.focus}
                  </p>
                </div>
                <span
                  className="font-tech"
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}
                >
                  Apply ↗
                </span>
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="band band--graphite">
        <p className="eyebrow">6-Month Program</p>
        <h2 className="band__heading">
          Gain real-world experience on a product that flies.
        </h2>
        <p className="section-description">
          We offer 6-month internships for final-year students in mechanical,
          aerospace, and electronics engineering streams.
        </p>

        <div
          className="tiles"
          style={{ "--cols": 3 } as React.CSSProperties}
          data-reveal=""
        >
          {CAREERS_DATA.internships.map((track) => (
            <div key={track.title} className="tile">
              <div className="tile__bar" />
              <h3>{track.title}</h3>
              <p>{track.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="closer" data-reveal="">
          <div>
            <p className="eyebrow">Apply Now</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 56px)" }}>
              Send your CV and cover letter.
            </h2>
            <p className="section-description" style={{ marginTop: 14 }}>
              Ready to join the future of Indian aerospace technology? Send your
              CV and cover letter to {SITE_META.careersEmail}.
            </p>
          </div>
          <a
            href={`mailto:${SITE_META.careersEmail}?subject=Application`}
            className="btn-primary cursor-target"
            data-cursor-label="Email CV"
          >
            Send application ↗
          </a>
        </div>
      </section>
    </>
  );
}
