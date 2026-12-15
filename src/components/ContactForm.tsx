"use client";

import { useState } from "react";
import { SITE_META } from "@/data/site";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "fallback" | "error"
  >("idle");
  const [statusMsg, setStatusMsg] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!subject.trim()) next.subject = "Please enter a subject.";
    if (message.trim().length < 10) {
      next.message = "Please enter at least 10 characters.";
    }
    return next;
  };

  const clearForm = () => {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setStatusMsg("Please check the highlighted fields above.");
      return;
    }

    const mailto = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(
      `${message.trim()}\n\n${name.trim()}\n${email.trim()}`
    )}`;
    setMailtoHref(mailto);
    setStatus("sending");
    setStatusMsg("Sending message…");

    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        setStatus("sent");
        setStatusMsg(
          `Message delivered to ${data.to}. Our engineering desk will respond shortly.`
        );
        clearForm();
        return;
      }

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
              _subject: `[Website Contact] ${subject.trim()}`,
              _template: "table",
              _replyto: email.trim(),
              Name: name.trim(),
              Email: email.trim(),
              Subject: subject.trim(),
              Message: message.trim(),
            }),
          }
        );

        const fsData = await fsRes.json().catch(() => null);
        if (fsRes.ok && (fsData?.success === "true" || fsData?.success === true)) {
          setStatus("sent");
          setStatusMsg(
            `Message sent to ${SITE_META.email}. (First-time note: if not yet activated, click the one-time activation link in ${SITE_META.email}.)`
          );
          clearForm();
          return;
        }
      }

      setStatus("fallback");
      setStatusMsg(
        `Could not send automatically right now. Click "Open Email App" below to send directly to ${SITE_META.email}.`
      );
    } catch {
      setStatus("fallback");
      setStatusMsg(
        `Network unreachable for automatic dispatch. Use "Open Email App" below (${SITE_META.email}).`
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form__grid">
        <div className="field">
          <label htmlFor="contact-name">Name *</label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
          />
          {errors.name && <span className="field__error">{errors.name}</span>}
        </div>

        <div className="field">
          <label htmlFor="contact-email">Email *</label>
          <input
            id="contact-email"
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={200}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@organization.com"
          />
          {errors.email && <span className="field__error">{errors.email}</span>}
        </div>

        <div className="field field--wide">
          <label htmlFor="contact-subject">Subject *</label>
          <input
            id="contact-subject"
            name="subject"
            required
            maxLength={200}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Engine integration, R&D collaboration, or inquiry"
          />
          {errors.subject && (
            <span className="field__error">{errors.subject}</span>
          )}
        </div>

        <div className="field field--wide">
          <label htmlFor="contact-message">Message *</label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            maxLength={5000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your platform, thrust requirements, or timeline..."
          />
          {errors.message && (
            <span className="field__error">{errors.message}</span>
          )}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 20,
          marginTop: 28,
        }}
      >
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn-primary cursor-target"
          data-cursor-label="Transmit"
        >
          {status === "sending" ? "Sending…" : "Send message"}{" "}
          <span aria-hidden="true">↗</span>
        </button>

        {mailtoHref && (
          <a href={mailtoHref} className="link-arrow cursor-target">
            Open Email App ↗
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
            marginTop: 14,
            fontSize: 13,
            letterSpacing: "0.14em",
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
