import { NextResponse, type NextRequest } from "next/server";

const recipient = "shakirbarkati313@gmail.com";
const MAX_MESSAGE_LENGTH = 5000;

function isValidContact(value: string) {
  const trimmed = value.trim();
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  const digits = trimmed.replace(/\D/g, "");
  return email || (digits.length >= 7 && digits.length <= 15);
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.nextUrl.host) {
    return NextResponse.json({ message: "Invalid request origin." }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ message: "Invalid form submission." }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const contact = typeof data.contact === "string" ? data.contact.trim() : "";
  const businessType = typeof data.businessType === "string" ? data.businessType.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  const honeypot = typeof data.website === "string" ? data.website.trim() : "";

  if (honeypot) {
    return NextResponse.json({ message: "Message received." });
  }
  if (!name || name.length > 120 || !isValidContact(contact) || !businessType || businessType.length > 160 || message.length < 20 || message.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json({ message: "Please check the form fields and try again." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !fromEmail) {
    return NextResponse.json(
      { message: "The contact form is not configured yet. Please email me directly at shakirbarkati313@gmail.com." },
      { status: 503 },
    );
  }

  try {
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipient],
        reply_to: contact.includes("@") ? contact : undefined,
        subject: "New portfolio enquiry from " + name,
        text: [
          "Name: " + name,
          "Email or Phone: " + contact,
          "Business Type: " + businessType,
          "",
          "Message:",
          message,
        ].join("\n"),
      }),
      cache: "no-store",
    });

    if (!emailResponse.ok) {
      return NextResponse.json({ message: "Email delivery failed. Please try again or contact me directly." }, { status: 502 });
    }

    return NextResponse.json({ message: "Your message has been sent." });
  } catch {
    return NextResponse.json({ message: "Unable to send your message right now. Please try again later." }, { status: 502 });
  }
}
