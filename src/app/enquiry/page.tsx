import type { Metadata } from "next";
import { EnquirySection } from "@/components/EnquirySection";

export const metadata: Metadata = {
  title: "Enquiry",
  description:
    "Request a commercial quote for Vayuvya Defence 100N, 250N, 400N micro turbojets or custom aerospace propulsion systems.",
};

export default function EnquiryPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Commercial &amp; Technical Quotes</p>
        <h1>Enquiry.</h1>
        <div className="page-hero__rule" />
        <p className="page-hero__lead">
          Submit your organization, product selection, quantity, mission use
          case, end user, and contact details so our propulsion team can prepare
          a tailored quotation.
        </p>
      </section>

      <EnquirySection />
    </>
  );
}
