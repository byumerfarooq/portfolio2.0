import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  website?: string;
  currentTools?: string;
  scope?: string;
  message?: string;
  honeypot?: string;
}

// Simple in-memory rate limiter (5 submissions per IP per 10 minutes)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }

  entry.count += 1;
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanField(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a few minutes or email directly." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactPayload;

    // Silent honeypot trap for automated spam bots
    if (body.honeypot && body.honeypot.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = cleanField(body.name, 120);
    const email = cleanField(body.email, 160);
    const company = cleanField(body.company, 160);
    const website = cleanField(body.website, 240);
    const currentTools = cleanField(body.currentTools, 120);
    const scope = cleanField(body.scope, 160);
    const message = cleanField(body.message, 4000);

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and project details." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Email delivery is not configured yet (missing RESEND_API_KEY). Please add your Resend API key or email mumerfarooq557@gmail.com directly.",
          code: "MISSING_RESEND_KEY",
        },
        { status: 503 }
      );
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || "mumerfarooq557@gmail.com";
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    const resend = new Resend(apiKey);

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeCompany = escapeHtml(company || "Not provided");
    const safeWebsite = escapeHtml(website || "Not provided");
    const safeTools = escapeHtml(currentTools || "Not specified");
    const safeScope = escapeHtml(scope || "Not specified");
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const subjectCompany = company ? ` (${company})` : "";
    const subject = `New Portfolio Inquiry from ${name}${subjectCompany}`;

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 32px 20px;">
        <div style="max-width: 600px; margin: 0 auto; background: #193854; border: 1px solid rgba(184, 219, 217, 0.22); border-radius: 16px; padding: 28px;">
          <p style="margin: 0 0 6px; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #ECB365; font-weight: 700;">
            New Strategy Brief
          </p>
          <h1 style="margin: 0 0 20px; font-size: 22px; color: #ffffff;">
            ${safeName} reached out via your portfolio
          </h1>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #B8DBD9; width: 140px;">Name</td>
              <td style="padding: 8px 0; color: #ffffff; font-weight: 600;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #B8DBD9;">Work Email</td>
              <td style="padding: 8px 0; color: #ECB365;">${safeEmail}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #B8DBD9;">Company</td>
              <td style="padding: 8px 0; color: #ffffff;">${safeCompany}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #B8DBD9;">Website</td>
              <td style="padding: 8px 0; color: #ffffff;">${safeWebsite}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #B8DBD9;">Current Stack</td>
              <td style="padding: 8px 0; color: #ffffff;">${safeTools}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #B8DBD9;">Estimated Scope</td>
              <td style="padding: 8px 0; color: #ffffff;">${safeScope}</td>
            </tr>
          </table>

          <div style="background: #11283D; border: 1px solid rgba(184, 219, 217, 0.18); border-radius: 12px; padding: 16px;">
            <p style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #ECB365; font-weight: 700;">
              Automation Requirements
            </p>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #e2e8f0;">
              ${safeMessage}
            </p>
          </div>
        </div>
      </div>
    `;

    const text = [
      `New Portfolio Inquiry from ${name}`,
      `Email: ${email}`,
      `Company: ${company || "Not provided"}`,
      `Website: ${website || "Not provided"}`,
      `Current Stack: ${currentTools || "Not specified"}`,
      `Estimated Scope: ${scope || "Not specified"}`,
      "",
      "Automation Requirements:",
      message,
    ].join("\n");

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject,
      html,
      text,
    });

    if (error) {
      console.error("Resend API error:", error);
      return NextResponse.json(
        { error: error.message || "Unable to send your message right now. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, id: data?.id });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json(
      { error: "Failed to process your request. Please try again or reach out via email." },
      { status: 500 }
    );
  }
}
