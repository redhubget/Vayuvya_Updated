import { NextResponse } from "next/server";
import { sendSiteEmail } from "@/lib/mailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      quoteRef,
      company,
      product,
      otherProduct,
      quantity,
      useCase,
      endUser,
      country,
      contactName,
      designation,
      email,
      phone,
      timeline,
      notes,
    } = body ?? {};

    if (
      !company ||
      !product ||
      (product === "Other" && !otherProduct) ||
      !quantity ||
      !useCase ||
      !endUser ||
      !country ||
      !contactName ||
      !email ||
      !phone
    ) {
      return NextResponse.json(
        { ok: false, error: "Missing required enquiry fields." },
        { status: 400 }
      );
    }

    const selectedProduct =
      product === "Other" ? `Other — ${String(otherProduct).trim()}` : product;

    const text = [
      `Quote Reference: ${quoteRef || "N/A"}`,
      `Company Name: ${company}`,
      `Product Requested: ${selectedProduct}`,
      `Quantity: ${quantity} units`,
      `Use Case / Platform: ${useCase}`,
      `End User: ${endUser}`,
      `Country: ${country}`,
      `Target Delivery Timeline: ${timeline || "Not specified"}`,
      `Contact Name: ${contactName}${designation ? ` (${designation})` : ""}`,
      `Email ID: ${email}`,
      `Phone Number: ${phone}`,
      notes ? `\nTechnical Specifications & Notes:\n${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const result = await sendSiteEmail({
      subject: `[${quoteRef || "RFQ"}] Quote Enquiry — ${selectedProduct} (${company})`,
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

    return NextResponse.json({
      ok: true,
      to: result.to,
      provider: result.provider,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to process enquiry.",
      },
      { status: 500 }
    );
  }
}
