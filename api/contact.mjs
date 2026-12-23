// Contact form endpoint for angelozuffiano.com.
// POST { name, email, message, _gotcha? } as JSON or form-encoded.
// Delivers via Resend. Requires RESEND_API_KEY in the Vercel project env.
// Optional: CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL.

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_TO = "agaz1985@gmail.com";
const DEFAULT_FROM = "Angelo Zuffianò <job@angelozuffiano.com>";

const clean = (value) => (typeof value === "string" ? value.trim() : "");

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const parseBody = (req) => {
  if (req.body && typeof req.body === "object") return req.body;

  const raw = typeof req.body === "string" ? req.body : "";
  const type = String(req.headers["content-type"] || "");

  if (!raw) return {};

  try {
    if (type.includes("application/json")) return JSON.parse(raw);
    if (type.includes("application/x-www-form-urlencoded")) {
      return Object.fromEntries(new URLSearchParams(raw));
    }
  } catch {
    return null;
  }

  return {};
};

const wantsJson = (req) =>
  String(req.headers.accept || "").includes("application/json") ||
  String(req.headers["content-type"] || "").includes("application/json");

const redirectWithStatus = (res, status) => {
  res.statusCode = 303;
  res.setHeader("Location", `/contact/?status=${status}`);
  res.end();
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed." });
  }

  const body = parseBody(req);
  if (body === null) {
    return res.status(400).json({ ok: false, error: "Could not parse the request body." });
  }

  // Honeypot: bots fill hidden fields, humans never see them.
  if (clean(body._gotcha) || clean(body.company)) {
    return res.status(200).json({ ok: true });
  }

  const name = clean(body.name);
  const email = clean(body.email);
  const message = clean(body.message);

  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({ ok: false, error: "Please enter your name (2–100 characters)." });
  }
  if (!isValidEmail(email) || email.length > 200) {
    return res.status(400).json({ ok: false, error: "Please enter a valid email address." });
  }
  if (message.length < 5 || message.length > 5000) {
    return res
      .status(400)
      .json({ ok: false, error: "Please enter a message (5–5000 characters)." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      ok: false,
      error: "The contact form is not configured yet. Please send an email instead.",
    });
  }

  const to = process.env.CONTACT_TO_EMAIL || DEFAULT_TO;
  const from = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM;

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[angelozuffiano.com] Message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.error("Resend error", response.status, detail.slice(0, 300));
      return res.status(502).json({
        ok: false,
        error: "The message could not be sent right now. Please try again in a moment.",
      });
    }
  } catch (error) {
    console.error("Contact endpoint failure", error);
    return res.status(502).json({
      ok: false,
      error: "The message could not be sent right now. Please try again in a moment.",
    });
  }

  if (!wantsJson(req)) {
    return redirectWithStatus(res, "sent");
  }
  return res.status(200).json({ ok: true });
}
