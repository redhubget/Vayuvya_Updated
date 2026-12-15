import nodemailer from "nodemailer";

export interface SendMailInput {
  subject: string;
  text: string;
  replyTo: string;
}

export interface SendMailResult {
  delivered: boolean;
  to: string;
  provider?: "smtp" | "resend";
  error?: string;
}

export async function sendSiteEmail({
  subject,
  text,
  replyTo,
}: SendMailInput): Promise<SendMailResult> {
  const to = process.env.ENQUIRY_TO_EMAIL || "info@vayuvya.com";

  // Option 1: Resend API (zero-SMTP setup)
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const from =
      process.env.RESEND_FROM_EMAIL || "Vayuvya Website <onboarding@resend.dev>";
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: replyTo,
        subject,
        text,
      }),
    });
    if (!res.ok) {
      const detail = await res.text();
      return { delivered: false, to, error: `Resend failed: ${detail}` };
    }
    return { delivered: true, to, provider: "resend" };
  }

  // Option 2: Standard SMTP (Gmail / Zoho / Workspace / Outlook / SES)
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, "").trim();
  const port = Number(process.env.SMTP_PORT || 587);

  if (!host || !user || !pass) {
    return {
      delivered: false,
      to,
      error: "EMAIL_NOT_CONFIGURED",
    };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM || `"Vayuvya Website" <${user}>`,
    to,
    replyTo,
    subject,
    text,
  });

  return { delivered: true, to, provider: "smtp" };
}
