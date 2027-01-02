import nodemailer from "nodemailer";

export const runtime = "nodejs";

const businessTypes = new Set([
  "Other",
  "Fabric & Textiles",
  "Fashion & Apparel",
  "Jewelry",
  "Electronics",
  "Food & Beverage",
  "Health & Beauty",
  "Home & Furniture",
  "Automotive",
  "Construction & Real Estate",
  "Education & Training",
  "Retail & Wholesale",
  "Professional Services",
  "Technology & Software",
]);

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestLog = new Map<string, number[]>();

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  businessType?: unknown;
  discussion?: unknown;
  website?: unknown;
};

function jsonError(message: string, status: number, errors?: Record<string, string>) {
  return Response.json({ success: false, message, ...(errors ? { errors } : {}) }, { status });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function isValidEmail(value: string) {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function isRateLimited(ip: string, now = Date.now()) {
  const recentRequests = (requestLog.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );

  if (recentRequests.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, recentRequests);
    return true;
  }

  recentRequests.push(now);
  requestLog.set(ip, recentRequests);

  if (requestLog.size > 5_000) {
    for (const [key, timestamps] of requestLog) {
      if (timestamps.every((timestamp) => now - timestamp >= RATE_LIMIT_WINDOW_MS)) {
        requestLog.delete(key);
      }
    }
  }

  return false;
}

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    if (origin && host) {
      try {
        if (new URL(origin).host !== host) {
          return jsonError("This request could not be verified.", 403);
        }
      } catch {
        return jsonError("This request could not be verified.", 403);
      }
    }

    const contentLength = Number(request.headers.get("content-length") ?? 0);
    if (contentLength > 12_000) {
      return jsonError("Your message is too large. Please shorten it and try again.", 413);
    }

    let payload: ContactPayload;
    try {
      payload = (await request.json()) as ContactPayload;
    } catch {
      return jsonError("Please submit a valid contact form.", 400);
    }

    // Honeypot: silently accept automated submissions without sending email.
    if (typeof payload.website === "string" && payload.website.trim().length > 0) {
      return Response.json({ success: true });
    }

    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp = forwardedFor?.split(",")[0]?.trim()
      || request.headers.get("x-real-ip")
      || "unknown";

    if (isRateLimited(clientIp)) {
      return jsonError("Too many enquiries have been sent from this connection. Please wait a few minutes and try again.", 429);
    }

    const name = typeof payload.name === "string" ? payload.name.trim() : "";
    const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
    const businessType = typeof payload.businessType === "string" ? payload.businessType : "";
    const discussion = typeof payload.discussion === "string" ? payload.discussion.trim() : "";
    const errors: Record<string, string> = {};

    if (!name) errors.name = "Please enter your name.";
    else if (name.length < 2) errors.name = "Name must be at least 2 characters.";
    else if (name.length > 80) errors.name = "Name must be 80 characters or fewer.";

    if (!email) errors.email = "Please enter your email address.";
    else if (!isValidEmail(email)) errors.email = "Enter a valid email address.";

    if (!businessTypes.has(businessType)) {
      errors.businessType = "Please select a valid business type.";
    }

    if (discussion.length > 500) {
      errors.discussion = "Keep your message within 500 characters.";
    }

    if (Object.keys(errors).length > 0) {
      return jsonError("Please check the highlighted fields.", 422, errors);
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpSecure = process.env.SMTP_SECURE === "true";
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const to = process.env.CONTACT_TO_EMAIL;

    if (!smtpHost || !smtpUser || !smtpPass || !to || ![465, 587].includes(smtpPort)) {
      console.error("Contact form SMTP configuration is incomplete or invalid.");
      return jsonError("The contact service is temporarily unavailable. Please try again later or contact me directly.", 503);
    }

    const safeName = name.replace(/[\r\n]+/g, " ");
    const safeDiscussion = discussion || "Not provided";
    const text = [
      "New project enquiry from your portfolio website",
      "",
      `Name: ${safeName}`,
      `Email: ${email}`,
      `Business type: ${businessType}`,
      "",
      "Project discussion:",
      safeDiscussion,
    ].join("\n");

    const html = `
      <div style="font-family:Arial,sans-serif;color:#14213D;line-height:1.6;max-width:640px;margin:0 auto">
        <div style="padding:24px;background:#14213D;color:#F5F7FA">
          <p style="margin:0;color:#20C7B7;font-size:12px;font-weight:bold;letter-spacing:2px">NEW PROJECT ENQUIRY</p>
          <h1 style="margin:8px 0 0;font-size:24px">Portfolio contact form</h1>
        </div>
        <div style="padding:24px;border:1px solid #e2e8f0">
          <p><strong>Name:</strong> ${escapeHtml(safeName)}</p>
          <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
          <p><strong>Business type:</strong> ${escapeHtml(businessType)}</p>
          <div style="margin-top:20px">
            <strong>Project discussion</strong>
            <p style="white-space:pre-wrap">${escapeHtml(safeDiscussion)}</p>
          </div>
        </div>
        <p style="color:#64748B;font-size:12px">Reply directly to this email to respond to the enquirer.</p>
      </div>
    `;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: { user: smtpUser, pass: smtpPass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });

    await transporter.sendMail({
      from: { name: "Shakir Barkati", address: smtpUser },
      to,
      replyTo: email,
      subject: `New project enquiry from ${safeName}`,
      text,
      html,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Unexpected contact email delivery error:", error);
    return jsonError("Your message could not be delivered right now. Please try again later.", 502);
  }
}
