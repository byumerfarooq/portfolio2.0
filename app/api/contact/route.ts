import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  website?: unknown;
  currentTools?: unknown;
  scope?: unknown;
  message?: unknown;
  honeypot?: unknown;
}

// In-memory rate limiter with automatic stale-entry pruning
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 8;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_BODY_BYTES = 32 * 1024;
const RESEND_TIMEOUT_MS = 12_000;

function pruneExpiredRateLimits(now: number) {
  if (rateLimitMap.size < 200) return;
  for (const [key, entry] of rateLimitMap.entries()) {
    if (now > entry.resetAt) {
      rateLimitMap.delete(key);
    }
  }
}

function checkRateLimit(key: string): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  pruneExpiredRateLimits(now);

  const entry = rateLimitMap.get(key);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { limited: false, retryAfterSec: 0 };
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    const retryAfterSec = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
    return { limited: true, retryAfterSec };
  }

  entry.count += 1;
  return { limited: false, retryAfterSec: 0 };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Strip control characters and CR/LF for single-line header/meta fields
function cleanSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\r\n\x00-\x1F\x7F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

// Preserve newlines for message body while stripping dangerous control chars
function cleanMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\r\n/g, "\n")
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  if (email.length < 5 || email.length > 254) return false;
  if (email.includes("..")) return false;
  const parts = email.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || !domain || local.length > 64) return false;
  if (local.startsWith(".") || local.endsWith(".")) return false;
  if (!/^[^\s@]+$/.test(local)) return false;
  if (!/^[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+$/.test(domain)) return false;
  return true;
}

function formatSafeWebsiteHtml(website: string): string {
  if (!website) return "Not provided";
  const escaped = escapeHtml(website);
  try {
    const candidate = /^https?:\/\//i.test(website) ? website : `https://${website}`;
    const parsed = new URL(candidate);
    if ((parsed.protocol === "http:" || parsed.protocol === "https:") && parsed.hostname.includes(".")) {
      return `<a href="${escapeHtml(parsed.toString())}" style="color:#ECB365;text-decoration:underline;">${escaped}</a>`;
    }
  } catch {
    // Fall back to plain escaped text for non-URLs
  }
  return escaped;
}

export async function POST(request: NextRequest) {
  try {
    const contentLengthHeader = request.headers.get("content-length");
    if (contentLengthHeader) {
      const parsedLength = Number(contentLengthHeader);
      if (Number.isFinite(parsedLength) && parsedLength > MAX_BODY_BYTES) {
        return NextResponse.json(
          { error: "Submission is too large. Please shorten your message and try again." },
          { status: 413 }
        );
      }
    }

    const rawText = await request.text();
    if (!rawText || rawText.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        {
          error: !rawText
            ? "Empty request body. Please fill out the contact form and try again."
            : "Submission is too large. Please keep your message under 4,000 characters.",
        },
        { status: !rawText ? 400 : 413 }
      );
    }

    let parsedBody: unknown;
    try {
      parsedBody = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        { error: "Invalid request format. Please refresh the page and try again." },
        { status: 400 }
      );
    }

    if (!parsedBody || typeof parsedBody !== "object" || Array.isArray(parsedBody)) {
      return NextResponse.json(
        { error: "Invalid submission payload." },
        { status: 400 }
      );
    }

    const body = parsedBody as ContactPayload;

    // Silent honeypot trap for automated spam bots
    if (typeof body.honeypot === "string" && body.honeypot.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const forwardedIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip")?.trim();
    const userAgent = request.headers.get("user-agent")?.slice(0, 80) || "ua";
    const rateKey = forwardedIp ? `ip:${forwardedIp}` : `anon:${userAgent}`;

    const rateStatus = checkRateLimit(rateKey);
    if (rateStatus.limited) {
      return NextResponse.json(
        { error: "Too many submissions in a short time. Please wait a few minutes or email directly." },
        {
          status: 429,
          headers: { "Retry-After": String(rateStatus.retryAfterSec) },
        }
      );
    }

    const name = cleanSingleLine(body.name, 120);
    const email = cleanSingleLine(body.email, 254).toLowerCase();
    const company = cleanSingleLine(body.company, 160);
    const website = cleanSingleLine(body.website, 240);
    const currentTools = cleanSingleLine(body.currentTools, 120);
    const scope = cleanSingleLine(body.scope, 160);
    const message = cleanMultiline(body.message, 4000);

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name (at least 2 characters).", field: "name" },
        { status: 400 }
      );
    }

    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid work email address.", field: "email" },
        { status: 400 }
      );
    }

    if (!message || message.length < 10) {
      return NextResponse.json(
        {
          error: "Please share a bit more detail about what you want automated (at least 10 characters).",
          field: "message",
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Email delivery is not configured on this server yet (missing RESEND_API_KEY). You can still send your brief directly via email below.",
          code: "MISSING_RESEND_KEY",
        },
        { status: 503 }
      );
    }

    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || "mumerfarooq557@gmail.com";
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";

    const resend = new Resend(apiKey);

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeCompany = escapeHtml(company || "Not provided");
    const safeWebsiteHtml = formatSafeWebsiteHtml(website);
    const safeTools = escapeHtml(currentTools || "Not specified");
    const safeScope = escapeHtml(scope || "Not specified");
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const subjectCompany = company ? ` (${company})` : "";
    const subject = `New Portfolio Inquiry from ${name}${subjectCompany}`.slice(0, 200);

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
              <td style="padding: 8px 0; color: #ffffff;">${safeWebsiteHtml}</td>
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

    const sendPromise = resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject,
      html,
      text,
    });

    const timeoutPromise = new Promise<never>((_, reject) => {
      setTimeout(() => reject(new Error("RESEND_TIMEOUT")), RESEND_TIMEOUT_MS);
    });

    const { data, error } = await Promise.race([sendPromise, timeoutPromise]);

    if (error) {
      console.error("Resend API error:", error);
      const isSandboxOrAuth =
        error.name === "validation_error" ||
        error.name === "restricted_api_key" ||
        error.name === "invalid_api_key" ||
        /testing emails to your own email|verify a domain/i.test(error.message || "");

      return NextResponse.json(
        {
          error: isSandboxOrAuth
            ? "Email sender verification is required on Resend before sending to this recipient. Please use the direct email button below."
            : error.message || "Email delivery failed. Please try again or email directly.",
          code: error.name || "RESEND_ERROR",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, id: data?.id });
  } catch (err) {
    if (err instanceof Error && err.message === "RESEND_TIMEOUT") {
      return NextResponse.json(
        {
          error: "Email service timed out. Please try again or send your brief directly via email.",
          code: "RESEND_TIMEOUT",
        },
        { status: 504 }
      );
    }

    console.error("Contact route error:", err);
    return NextResponse.json(
      { error: "Unable to process your submission right now. Please try again or email directly." },
      { status: 500 }
    );
  }
}
