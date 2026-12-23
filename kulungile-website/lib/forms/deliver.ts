/**
 * Server-only delivery of form submissions. Reuses no external SDKs.
 *
 * Configure ONE of the following in `.env.local` (and your host's env settings):
 *
 *  A) Resend (email):
 *       RESEND_API_KEY=...
 *       FORM_TO_EMAIL=practice@yourdomain.com
 *       FORM_FROM_EMAIL="Kulungile <forms@yourverifieddomain.com>"
 *
 *  B) Any webhook / form service that accepts JSON (Formspree, Make, Zapier, n8n...):
 *       FORM_WEBHOOK_URL=https://...
 *
 * If neither is set, `deliver` reports "not_configured" and the UI says so honestly.
 */

export type DeliverResult =
  | { ok: true }
  | { ok: false; reason: "not_configured" | "failed" };

type Message = { subject: string; text: string; replyTo?: string };

const clean = (s: string) => s.replace(/[\r\n]+/g, " ");

export async function deliver(msg: Message): Promise<DeliverResult> {
  const { RESEND_API_KEY, FORM_TO_EMAIL, FORM_FROM_EMAIL, FORM_WEBHOOK_URL } = process.env;
  const subject = clean(msg.subject);

  try {
    if (RESEND_API_KEY && FORM_TO_EMAIL && FORM_FROM_EMAIL) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: FORM_FROM_EMAIL,
          to: [FORM_TO_EMAIL],
          subject,
          text: msg.text,
          reply_to: msg.replyTo,
        }),
      });
      return res.ok ? { ok: true } : { ok: false, reason: "failed" };
    }

    if (FORM_WEBHOOK_URL) {
      const res = await fetch(FORM_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ subject, message: msg.text, email: msg.replyTo }),
      });
      return res.ok ? { ok: true } : { ok: false, reason: "failed" };
    }
  } catch {
    return { ok: false, reason: "failed" };
  }

  return { ok: false, reason: "not_configured" };
}