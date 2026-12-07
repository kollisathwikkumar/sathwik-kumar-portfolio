import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { CONTACT_DATA } from "@/data/portfolio";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
};

function stripHeaderControlChars(input: string): string {
  return input.replaceAll(/[\r\n\0]+/g, " ").trim();
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildMailtoUrl(to: string, name: string, email: string, message: string): string {
  const subject = encodeURIComponent(`[Portfolio] Message from ${name}`);
  const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`);
  return `mailto:${to}?subject=${subject}&body=${body}`;
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const rawName =
    typeof body.name === "string" ? stripHeaderControlChars(body.name) : "";
  const rawEmail = typeof body.email === "string" ? body.email.trim() : "";
  const rawMessage = typeof body.message === "string" ? body.message.trim() : "";

  if (!rawMessage) {
    return NextResponse.json(
      { ok: false, error: "Write a few words first." },
      { status: 400 }
    );
  }

  if (rawMessage.length > 4000) {
    return NextResponse.json(
      { ok: false, error: "Message is too long (max 4,000 characters)." },
      { status: 400 }
    );
  }

  if (/[\r\n\0]/.test(rawEmail) || !EMAIL_RE.test(rawEmail) || rawEmail.length > 254) {
    return NextResponse.json(
      { ok: false, error: "Enter a valid email address so I can reply." },
      { status: 400 }
    );
  }

  const senderName = (rawName || "Portfolio Visitor").slice(0, 120);
  const toEmail = process.env.CONTACT_TO_EMAIL || CONTACT_DATA.email;
  const subject = `[Portfolio] Message from ${senderName}`;
  const textBody = [
    `New portfolio contact message`,
    ``,
    `Name: ${senderName}`,
    `Reply-To: ${rawEmail}`,
    ``,
    `Message:`,
    rawMessage,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #141414; max-width: 600px; line-height: 1.6;">
      <p style="font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: #0038FF; margin: 0 0 8px;">Portfolio Contact</p>
      <h2 style="margin: 0 0 16px; font-size: 20px;">Message from ${escapeHtml(senderName)}</h2>
      <p style="margin: 0 0 12px;"><strong>Email:</strong> <a href="mailto:${escapeHtml(rawEmail)}">${escapeHtml(rawEmail)}</a></p>
      <div style="padding: 16px; background: #f8f9fc; border-left: 3px solid #0038FF; border-radius: 6px; white-space: pre-wrap;">${escapeHtml(rawMessage)}</div>
    </div>
  `.trim();

  // 1. SMTP delivery (works directly with Gmail App Password or any SMTP provider)
  const smtpUser = process.env.SMTP_USER || process.env.GMAIL_USER;
  const smtpPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;

  if (smtpUser && smtpPass) {
    try {
      const parsedPort = Number(process.env.SMTP_PORT || 465);
      const port =
        Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535
          ? parsedPort
          : 465;
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM || `"${senderName.replaceAll('"', "")}" <${smtpUser}>`,
        to: toEmail,
        replyTo: `${senderName} <${rawEmail}>`,
        subject,
        text: textBody,
        html: htmlBody,
      });

      return NextResponse.json({ ok: true, delivered: true, provider: "smtp" });
    } catch (error) {
      console.error("[api/contact] SMTP delivery error:", error);
      return NextResponse.json(
        { ok: false, error: "Could not deliver via SMTP right now. Please try again." },
        { status: 502 }
      );
    }
  }

  // 2. Resend HTTPS API
  if (process.env.RESEND_API_KEY) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || "Portfolio Contact <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: rawEmail,
          subject,
          text: textBody,
          html: htmlBody,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error("[api/contact] Resend error:", resendRes.status, errText);
        return NextResponse.json(
          { ok: false, error: "Email service rejected the request. Please try again." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, delivered: true, provider: "resend" });
    } catch (error) {
      console.error("[api/contact] Resend request failed:", error);
      return NextResponse.json(
        { ok: false, error: "Failed to reach email service. Please try again." },
        { status: 502 }
      );
    }
  }

  // 3. Web3Forms HTTPS API
  if (process.env.WEB3FORMS_ACCESS_KEY) {
    try {
      const w3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY,
          name: senderName,
          email: rawEmail,
          subject,
          message: rawMessage,
        }),
      });

      if (!w3Res.ok) {
        return NextResponse.json(
          { ok: false, error: "Failed to deliver message via Web3Forms." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, delivered: true, provider: "web3forms" });
    } catch (error) {
      console.error("[api/contact] Web3Forms request failed:", error);
      return NextResponse.json(
        { ok: false, error: "Failed to reach Web3Forms service." },
        { status: 502 }
      );
    }
  }

  // 4. Honest fallback when server email credentials are not configured yet
  return NextResponse.json({
    ok: true,
    delivered: false,
    reason: "not_configured",
    mailtoUrl: buildMailtoUrl(toEmail, senderName, rawEmail, rawMessage),
  });
}
