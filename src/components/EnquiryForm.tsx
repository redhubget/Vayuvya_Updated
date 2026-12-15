"use client";

import { useEffect, useState } from "react";
import { SITE_META } from "@/data/site";

export type ProductOption =
  | "100N Micro Turbojet (Vayu 100)"
  | "250N Micro Turbojet (Vayu 250)"
  | "400N Micro Turbojet (Vayu 400)"
  | "Other";

const PRODUCT_OPTIONS: ProductOption[] = [
  // "100N Micro Turbojet (Vayu 100)", // Uncomment when 100N is published
  "250N Micro Turbojet (Vayu 250)",
  // "400N Micro Turbojet (Vayu 400)", // Uncomment when 400N is published
  "Other",
];

const END_USER_OPTIONS = [
  "Armed Forces / Ministry of Defence",
  "DRDO / Defence PSU / Government Lab",
  "Aerospace / UAV OEM",
  "University / Research Institution",
  "Commercial Aerospace Operator",
  "Other",
];

const TIMELINE_OPTIONS = [
  "Immediate (Within 1 month)",
  "1–3 Months",
  "3–6 Months",
  "6–12 Months",
  "Exploratory / R&D Planning",
];

interface EnquiryErrors {
  company?: string;
  otherProduct?: string;
  quantity?: string;
  useCase?: string;
  endUser?: string;
  country?: string;
  contactName?: string;
  email?: string;
  phone?: string;
}

function mapSlugToOption(slug?: string | null): ProductOption {
  if (slug === "100n") return "100N Micro Turbojet (Vayu 100)";
  if (slug === "250n") return "250N Micro Turbojet (Vayu 250)";
  if (slug === "400n") return "400N Micro Turbojet (Vayu 400)";
  if (slug === "other") return "Other";
  return "250N Micro Turbojet (Vayu 250)";
}

export function EnquiryForm({ initialProduct }: { initialProduct?: string }) {
  const [company, setCompany] = useState("");
  const [product, setProduct] = useState<ProductOption>(() =>
    mapSlugToOption(initialProduct)
  );
  const [otherProduct, setOtherProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [useCase, setUseCase] = useState("");
  const [endUser, setEndUser] = useState(END_USER_OPTIONS[2]);
  const [country, setCountry] = useState("India");
  const [contactName, setContactName] = useState("");
  const [designation, setDesignation] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "fallback" | "error"
  >("idle");
  const [statusMsg, setStatusMsg] = useState("");
  const [quoteRef, setQuoteRef] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const p = params.get("product");
    if (p) {
      setProduct(mapSlugToOption(p));
    }
  }, []);

  const validate = (): EnquiryErrors => {
    const next: EnquiryErrors = {};
    if (!company.trim()) next.company = "Company or organization name is required.";
    if (product === "Other" && !otherProduct.trim()) {
      next.otherProduct = "Please specify the product or thrust class required.";
    }
    const qtyNum = Number(quantity);
    if (!quantity.trim() || Number.isNaN(qtyNum) || qtyNum <= 0) {
      next.quantity = "Please enter a valid unit quantity (1 or more).";
    }
    if (!useCase.trim()) next.useCase = "Please describe your use case or platform.";
    if (!endUser.trim()) next.endUser = "Please select an end user category.";
    if (!country.trim()) next.country = "Please enter the destination country.";
    if (!contactName.trim()) next.contactName = "Contact person name is required.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Please enter a valid work email ID.";
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 7) {
      next.phone = "Please enter a valid phone number.";
    }
    return next;
  };

  const clearForm = () => {
    setCompany("");
    setOtherProduct("");
    setQuantity("");
    setUseCase("");
    setContactName("");
    setDesignation("");
    setEmail("");
    setPhone("");
    setNotes("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setStatusMsg("Please review the highlighted fields above.");
      return;
    }

    const selectedProductLabel =
      product === "Other" ? `Other — ${otherProduct.trim()}` : product;
    const refId = `VYV-RFQ-${Date.now().toString().slice(-6)}`;
    const subjectLine = `[${refId}] Quote Enquiry — ${selectedProductLabel} (${company.trim()})`;
    const bodyLines = [
      `Quote Reference: ${refId}`,
      `Company Name: ${company.trim()}`,
      `Product Requested: ${selectedProductLabel}`,
      `Quantity: ${quantity.trim()} units`,
      `Use Case / Platform: ${useCase.trim()}`,
      `End User: ${endUser}`,
      `Country: ${country.trim()}`,
      `Target Timeline: ${timeline}`,
      `Contact Name: ${contactName.trim()}${
        designation.trim() ? ` (${designation.trim()})` : ""
      }`,
      `Email ID: ${email.trim()}`,
      `Phone Number: ${phone.trim()}`,
      notes.trim() ? `Additional Technical Requirements:\n${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const mailto = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(bodyLines)}`;

    setQuoteRef(refId);
    setMailtoHref(mailto);
    setStatus("sending");
    setStatusMsg("Sending structured enquiry...");

    const payload = {
      quoteRef: refId,
      company: company.trim(),
      product,
      otherProduct: otherProduct.trim(),
      quantity: quantity.trim(),
      useCase: useCase.trim(),
      endUser,
      country: country.trim(),
      contactName: contactName.trim(),
      designation: designation.trim(),
      email: email.trim(),
      phone: phone.trim(),
      timeline,
      notes: notes.trim(),
    };

    try {
      // 1. Try server-side SMTP/Resend if configured in .env.local
      const res = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        setStatus("sent");
        setStatusMsg(
          `Enquiry ${refId} delivered to ${data.to}. Our propulsion commercial desk will respond shortly.`
        );
        clearForm();
        return;
      }

      // 2. Zero-password automatic relay via FormSubmit when .env.local SMTP_PASS isn't set
      if (data?.code === "EMAIL_NOT_CONFIGURED") {
        const fsRes = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(SITE_META.email)}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              _subject: subjectLine,
              _template: "table",
              _replyto: email.trim(),
              "Quote Reference": refId,
              "Company Name": company.trim(),
              "Product Requested": selectedProductLabel,
              Quantity: `${quantity.trim()} units`,
              "Use Case / Platform": useCase.trim(),
              "End User": endUser,
              Country: country.trim(),
              "Target Timeline": timeline,
              "Contact Person": contactName.trim(),
              Designation: designation.trim() || "—",
              "Email ID": email.trim(),
              "Phone Number": phone.trim(),
              "Technical Notes": notes.trim() || "—",
            }),
          }
        );

        const fsData = await fsRes.json().catch(() => null);
        if (fsRes.ok && (fsData?.success === "true" || fsData?.success === true)) {
          setStatus("sent");
          setStatusMsg(
            `Enquiry ${refId} sent to ${SITE_META.email}. (First-time note: if not yet activated, click the one-time activation link in ${SITE_META.email}.)`
          );
          clearForm();
          return;
        }
      }

      setStatus("fallback");
      setStatusMsg(
        `Could not send automatically right now. Click "Open Quote Email" below to send the structured enquiry directly to ${SITE_META.email}.`
      );
    } catch {
      setStatus("fallback");
      setStatusMsg(
        `Network unreachable for automatic dispatch. Click "Open Quote Email" below to send via your mail app (${SITE_META.email}).`
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form__grid">
        <div className="field">
          <label htmlFor="enq-company">Company / Organization Name *</label>
          <input
            id="enq-company"
            name="company"
            autoComplete="organization"
            required
            maxLength={160}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g. Bharat Aerospace Systems Pvt. Ltd."
          />
          {errors.company && <span className="field__error">{errors.company}</span>}
        </div>

        <div className="field">
          <label htmlFor="enq-country">Country *</label>
          <input
            id="enq-country"
            name="country"
            autoComplete="country-name"
            required
            maxLength={100}
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="e.g. India"
          />
          {errors.country && <span className="field__error">{errors.country}</span>}
        </div>

        <div className="field">
          <label htmlFor="enq-product">Product Required *</label>
          <select
            id="enq-product"
            name="product"
            value={product}
            onChange={(e) => setProduct(e.target.value as ProductOption)}
          >
            {PRODUCT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="enq-quantity">Quantity (Units) *</label>
          <input
            id="enq-quantity"
            name="quantity"
            type="number"
            min={1}
            step={1}
            required
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g. 4"
          />
          {errors.quantity && <span className="field__error">{errors.quantity}</span>}
        </div>

        {product === "Other" && (
          <div className="field field--wide">
            <label htmlFor="enq-other-product">
              Specify Product / Custom Propulsion Requirement *
            </label>
            <input
              id="enq-other-product"
              name="otherProduct"
              required
              maxLength={220}
              value={otherProduct}
              onChange={(e) => setOtherProduct(e.target.value)}
              placeholder="Write the product name, thrust class (e.g. 500N), or custom CubeSat/propulsion requirement"
            />
            {errors.otherProduct && (
              <span className="field__error">{errors.otherProduct}</span>
            )}
          </div>
        )}

        <div className="field">
          <label htmlFor="enq-usecase">Use Case / Platform *</label>
          <input
            id="enq-usecase"
            name="useCase"
            required
            maxLength={220}
            value={useCase}
            onChange={(e) => setUseCase(e.target.value)}
            placeholder="e.g. Tactical UAV, M.A.L.E UAV, Target Drone, R&D Testbed"
          />
          {errors.useCase && <span className="field__error">{errors.useCase}</span>}
        </div>

        <div className="field">
          <label htmlFor="enq-enduser">End User *</label>
          <select
            id="enq-enduser"
            name="endUser"
            value={endUser}
            onChange={(e) => setEndUser(e.target.value)}
          >
            {END_USER_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.endUser && <span className="field__error">{errors.endUser}</span>}
        </div>

        <div className="field">
          <label htmlFor="enq-name">Contact Person Name *</label>
          <input
            id="enq-name"
            name="contactName"
            autoComplete="name"
            required
            maxLength={120}
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Full name"
          />
          {errors.contactName && (
            <span className="field__error">{errors.contactName}</span>
          )}
        </div>

        <div className="field">
          <label htmlFor="enq-designation">Designation / Role</label>
          <input
            id="enq-designation"
            name="designation"
            autoComplete="organization-title"
            maxLength={120}
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            placeholder="e.g. Head of Propulsion / Procurement Lead"
          />
        </div>

        <div className="field">
          <label htmlFor="enq-email">Email ID *</label>
          <input
            id="enq-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
          />
          {errors.email && <span className="field__error">{errors.email}</span>}
        </div>

        <div className="field">
          <label htmlFor="enq-phone">Phone Number *</label>
          <input
            id="enq-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            maxLength={40}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
          />
          {errors.phone && <span className="field__error">{errors.phone}</span>}
        </div>

        <div className="field field--wide">
          <label htmlFor="enq-timeline">Target Delivery Timeline</label>
          <select
            id="enq-timeline"
            name="timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
          >
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="field field--wide">
          <label htmlFor="enq-notes">
            Technical Specifications, Fuel / Altitude Profile &amp; Quote Notes
          </label>
          <textarea
            id="enq-notes"
            name="notes"
            rows={4}
            maxLength={5000}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Share operating altitude, ambient temperature, fuel preference (Jet-A1 / TS-1 / Diesel), FADEC interface, or compliance/certification requirements..."
          />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 16,
          marginTop: 28,
        }}
      >
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn-primary cursor-target"
          data-cursor-label="Request Quote"
        >
          {status === "sending" ? "Sending Enquiry…" : "Submit Enquiry"}{" "}
          <span aria-hidden="true">↗</span>
        </button>

        {mailtoHref && (
          <a
            href={mailtoHref}
            className="link-arrow cursor-target"
            data-cursor-label="Mail App"
          >
            Open Quote Email ({quoteRef}) ↗
          </a>
        )}
      </div>

      {statusMsg && (
        <div
          className="form__note font-tech"
          data-status={status}
          role="status"
          aria-live="polite"
          style={{
            marginTop: 16,
            fontSize: 13,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color:
              status === "sent"
                ? "#15803d"
                : status === "error" || status === "fallback"
                  ? "#b91c1c"
                  : "#555962",
          }}
        >
          {statusMsg}
        </div>
      )}
    </form>
  );
}
