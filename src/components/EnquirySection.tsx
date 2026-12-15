import { EnquiryForm } from "./EnquiryForm";
import { SITE_META } from "@/data/site";

export function EnquirySection({
  initialProduct,
}: {
  initialProduct?: string;
}) {
  return (
    <section
      id="enquiry"
      className="band band--light"
      data-header-theme="light"
      aria-labelledby="enquiry-heading"
    >
      <div className="contact">
        <div>
          <p className="eyebrow">Request a Quote</p>
          <h2 id="enquiry-heading" className="band__heading">
            Product Enquiry.
          </h2>
          <p className="split__body" style={{ fontSize: 17, lineHeight: 1.65 }}>
            Need pricing, lead times, or integration specifications for the Vayu
            micro-turbojet series or a custom propulsion build? Share your
            platform and operational details for a formal commercial quote.
          </p>

          <div
            className="tiles"
            style={{ "--cols": 1, marginTop: 32, gap: 14 } as React.CSSProperties}
          >
            <div className="tile" style={{ padding: "18px 20px" }}>
              <div className="tile__bar" />
              <p className="eyebrow" style={{ marginBottom: 6 }}>
                Available Thrust Classes
              </p>
              <p style={{ opacity: 0.9 }}>
                {/* 100N Micro Turbojet · */} 250N Micro Turbojet {/* · 400N Micro Turbojet */}
                · Custom / Other Propulsion
              </p>
            </div>
            <div className="tile" style={{ padding: "18px 20px" }}>
              <div className="tile__bar" />
              <p className="eyebrow" style={{ marginBottom: 6 }}>
                Direct Commercial Desk
              </p>
              <p style={{ opacity: 0.9 }}>
                {SITE_META.email} · {SITE_META.phone}
              </p>
            </div>
          </div>
        </div>

        <div>
          <EnquiryForm initialProduct={initialProduct} />
        </div>
      </div>
    </section>
  );
}
