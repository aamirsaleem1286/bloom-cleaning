import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2).max(100),
  phone: z.string().min(8).max(30),
  email: z.string().email().optional().or(z.literal("")),
  service: z.string().min(1).max(100),
  preferredDate: z.string().optional().or(z.literal("")),
  address: z.string().max(200).optional().or(z.literal("")),
  message: z.string().min(5).max(2000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check your details and try again." },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Optional webhook forwarding (e.g. Formspree, Make, Zapier, custom endpoint)
    const webhook = process.env.CONTACT_WEBHOOK_URL;
    if (webhook) {
      try {
        await fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            source: "mkbloomcleaning.com",
            type: "quote_request",
            ...data,
            submittedAt: new Date().toISOString(),
          }),
        });
      } catch (err) {
        console.error("Webhook forward failed:", err);
        // continue - we still accept the request
      }
    }

    // Log on server for visibility (no secrets)
    console.log("New quote request:", {
      name: data.name,
      phone: data.phone,
      service: data.service,
      preferredDate: data.preferredDate || "-",
      area: data.address || "-",
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      message: "Thank you for your enquiry. Our team will contact you shortly to confirm your quote.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to submit your request right now. Please call or WhatsApp us directly." },
      { status: 500 }
    );
  }
}
