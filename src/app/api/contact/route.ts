import { NextResponse } from "next/server";
import { sendSiteEmail } from "@/lib/mailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body ?? {};

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { ok: false, error: "All contact fields are required." },
        { status: 400 }
      );
    }

    const text = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      "",
      message,
    ].join("\n");

    const result = await sendSiteEmail({
      subject: `[Website Contact] ${subject}`,
      text,
      replyTo: email,
    });

    if (!result.delivered) {
      return NextResponse.json(
        {
          ok: false,
          code: result.error,
          to: result.to,
          error:
            result.error === "EMAIL_NOT_CONFIGURED"
              ? "Server email credentials (.env.local) are not configured yet."
              : result.error,
        },
        { status: result.error === "EMAIL_NOT_CONFIGURED" ? 503 : 500 }
      );
    }

    return NextResponse.json({ ok: true, to: result.to });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to send message.",
      },
      { status: 500 }
    );
  }
}
