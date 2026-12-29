import { NextResponse } from "next/server";
import { BRAND } from "@/config/brand";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      businessType?: string;
      monthlySqFt?: string;
      email?: string;
    };

    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: "Name and work email are required." },
        { status: 400 }
      );
    }

    const hashSeed = body.email
      .trim()
      .toLowerCase()
      .split("")
      .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const referenceCode = `TRD-26-${String(100 + (hashSeed % 900))}`;

    const payload = {
      referenceCode,
      brand: BRAND.name,
      name: body.name.trim(),
      businessType: body.businessType || "Contractor / Trade",
      monthlySqFt: body.monthlySqFt || "Unspecified",
      email: body.email.trim(),
      submittedAt: new Date().toISOString(),
    };

    // Optional Webhook Forward (Zapier / Make / Loops / Slack / Formspree)
    const webhookUrl = process.env.TRADE_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => {});
    }

    // Optional Resend Email Dispatch
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    if (resendApiKey) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: `${BRAND.fullName} <${BRAND.tradeEmail}>`,
          to: [BRAND.tradeEmail],
          reply_to: payload.email,
          subject: `[${referenceCode}] Trade Application — ${payload.name} (${payload.businessType})`,
          text: [
            `Reference: ${referenceCode}`,
            `Name: ${payload.name}`,
            `Business Type: ${payload.businessType}`,
            `Monthly Volume: ${payload.monthlySqFt}`,
            `Email: ${payload.email}`,
          ].join("\n"),
        }),
      }).catch(() => {});
    }

    return NextResponse.json({
      ok: true,
      referenceCode,
      discountTier: "25% Trade Account",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid trade application payload." },
      { status: 400 }
    );
  }
}
