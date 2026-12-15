import type { Metadata } from "next";
import { CONTACT_DATA } from "@/data/pages";
import { SITE_META } from "@/data/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Explore Vayu",
  description: CONTACT_DATA.heroLead,
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Explore Vayu</p>
        <h1>{CONTACT_DATA.heroTitle}</h1>
        <div className="page-hero__rule" />
        <p className="page-hero__lead">{CONTACT_DATA.heroLead}</p>
      </section>

      <section className="band band--light" data-header-theme="light">
        <div className="contact">
          <div aria-label="Get in touch">
            <p className="eyebrow">Get in touch</p>
            <h2 className="band__heading">Vayuvya HQ.</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 28, marginTop: 28 }}>
              <div>
                <p className="eyebrow" style={{ marginBottom: 6 }}>
                  Registered address
                </p>
                <p style={{ margin: 0, fontWeight: 600 }}>{SITE_META.companyName}</p>
                <p style={{ margin: "4px 0 0", color: "#3b3f47" }}>
                  {SITE_META.location}
                </p>
                <p
                  className="font-tech"
                  style={{
                    margin: "8px 0 0",
                    fontSize: 12,
                    letterSpacing: "0.14em",
                    color: "#555962",
                  }}
                >
                  GSTIN: {SITE_META.gstin} · CIN: {SITE_META.cin}
                </p>
              </div>

              <div>
                <p className="eyebrow" style={{ marginBottom: 6 }}>
                  Email
                </p>
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="font-display"
                  style={{ fontSize: 18, fontWeight: 700 }}
                >
                  {SITE_META.email}
                </a>
              </div>

              <div>
                <p className="eyebrow" style={{ marginBottom: 6 }}>
                  Phone
                </p>
                <a
                  href="tel:+917019561885"
                  className="font-display"
                  style={{ fontSize: 18, fontWeight: 700 }}
                >
                  {SITE_META.phone}
                </a>
              </div>

              <div>
                <p className="eyebrow" style={{ marginBottom: 6 }}>
                  Business hours
                </p>
                {CONTACT_DATA.hours.map((line) => (
                  <p key={line} style={{ margin: "2px 0", fontSize: 14, color: "#3b3f47" }}>
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow">Direct Inquiry</p>
            <h2 className="band__heading" style={{ marginBottom: 28 }}>
              Send us a message.
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="band">
        <p className="eyebrow">Collaboration</p>
        <h2 className="band__heading">Partnership opportunities.</h2>
        <p className="section-description">
          We’re always interested in collaborating with organizations that share
          our vision of advancing India’s aerospace capabilities. Let’s explore
          how we can work together.
        </p>

        <div
          className="tiles"
          style={{ "--cols": 3 } as React.CSSProperties}
          data-reveal=""
        >
          {CONTACT_DATA.partnerships.map((item) => (
            <div key={item.title} className="tile">
              <div className="tile__bar" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
