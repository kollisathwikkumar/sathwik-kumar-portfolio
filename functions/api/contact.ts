type ContactEnv = {
  RESEND_API_KEY?: string;
  RESEND_FROM?: string;
  WEB3FORMS_ACCESS_KEY?: string;
  CONTACT_TO_EMAIL?: string;
};

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
};

const DEFAULT_TO_EMAIL = "sathwikkumar271@gmail.com";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 16_384;

function stripHeaderControlChars(input: string): string {
  return input.replace(/[\r\n\0]+/g, " ").trim();
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildMailtoUrl(
  to: string,
  name: string,
  email: string,
  message: string
): string {
  const subject = encodeURIComponent(`[Portfolio] Message from ${name}`);
  const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`);
  return `mailto:${to}?subject=${subject}&body=${body}`;
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const parsed = new URL(origin);
    if (
      parsed.protocol === "https:" &&
      (parsed.hostname === "sathwikkumar.pages.dev" ||
        parsed.hostname.endsWith(".sathwikkumar.pages.dev"))
    ) {
      return true;
    }
    if (
      parsed.protocol === "http:" &&
      (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export async function onRequest(context: {
  request: Request;
}): Promise<Response> {
  if (context.request.method !== "POST") {
    return json({ ok: false, error: "Method not allowed." }, 405);
  }
  return json({ ok: false, error: "Invalid request." }, 400);
}

export async function onRequestPost(context: {
  request: Request;
  env: ContactEnv;
}): Promise<Response> {
  const { request, env } = context;

  if (!isAllowedOrigin(request)) {
    return json({ ok: false, error: "Origin not allowed." }, 403);
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return json(
      { ok: false, error: "Content-Type must be application/json." },
      415
    );
  }

  const contentLength = Number(request.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return json({ ok: false, error: "Request body too large." }, 413);
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return json({ ok: false, error: "Could not read request body." }, 400);
  }

  if (rawText.length > MAX_BODY_BYTES) {
    return json({ ok: false, error: "Request body too large." }, 413);
  }

  let body: ContactPayload;
  try {
    body = JSON.parse(rawText) as ContactPayload;
  } catch {
    return json({ ok: false, error: "Invalid JSON payload." }, 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ ok: false, error: "Invalid request payload." }, 400);
  }

  const rawName =
    typeof body.name === "string" ? stripHeaderControlChars(body.name) : "";
  const rawEmail = typeof body.email === "string" ? body.email.trim() : "";
  const rawMessage = typeof body.message === "string" ? body.message.trim() : "";

  if (!rawMessage) {
    return json({ ok: false, error: "Write a few words first." }, 400);
  }

  if (rawMessage.length > 4000) {
    return json(
      { ok: false, error: "Message is too long (max 4,000 characters)." },
      400
    );
  }

  if (
    /[\r\n\0]/.test(rawEmail) ||
    !EMAIL_RE.test(rawEmail) ||
    rawEmail.length > 254
  ) {
    return json(
      { ok: false, error: "Enter a valid email address so I can reply." },
      400
    );
  }

  const senderName = (rawName || "Portfolio Visitor").slice(0, 120);
  const toEmail = env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
  const subject = `[Portfolio] Message from ${senderName}`;
  const textBody = [
    "New portfolio contact message",
    "",
    `Name: ${senderName}`,
    `Reply-To: ${rawEmail}`,
    "",
    "Message:",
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

  if (env.RESEND_API_KEY) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          from:
            env.RESEND_FROM || "Portfolio Contact <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: rawEmail,
          subject,
          text: textBody,
          html: htmlBody,
        }),
      });

      if (!resendRes.ok) {
        return json(
          {
            ok: false,
            error: "Email service rejected the request. Please try again.",
          },
          502
        );
      }

      return json({ ok: true, delivered: true, provider: "resend" });
    } catch {
      return json(
        {
          ok: false,
          error: "Failed to reach email service. Please try again.",
        },
        502
      );
    }
  }

  if (env.WEB3FORMS_ACCESS_KEY) {
    try {
      const w3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          access_key: env.WEB3FORMS_ACCESS_KEY,
          name: senderName,
          email: rawEmail,
          subject,
          message: rawMessage,
        }),
      });

      if (!w3Res.ok) {
        return json(
          { ok: false, error: "Failed to deliver message via Web3Forms." },
          502
        );
      }

      const w3Json = (await w3Res.json().catch(() => null)) as {
        success?: boolean;
      } | null;
      if (!w3Json || w3Json.success !== true) {
        return json(
          { ok: false, error: "Web3Forms rejected the submission." },
          502
        );
      }

      return json({ ok: true, delivered: true, provider: "web3forms" });
    } catch {
      return json(
        { ok: false, error: "Failed to reach Web3Forms service." },
        502
      );
    }
  }

  return json({
    ok: true,
    delivered: false,
    reason: "not_configured",
    mailtoUrl: buildMailtoUrl(toEmail, senderName, rawEmail, rawMessage),
  });
}
