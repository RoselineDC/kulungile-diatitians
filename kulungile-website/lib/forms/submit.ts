export const NOT_CONFIGURED_MESSAGE =
  "Our online form isn\u2019t available right now, and your message has not been sent. Please contact us directly by phone, email or WhatsApp instead.";

/** Browser helper. Resolves ok:true ONLY when the server confirms delivery. */
export async function postForm(
  url: string,
  data: unknown
): Promise<{ ok: true } | { ok: false; message: string }> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) return { ok: true };
    if (res.status === 503) return { ok: false, message: NOT_CONFIGURED_MESSAGE };
    if (res.status === 400) {
      return { ok: false, message: "Some details need attention. Please check the form and try again." };
    }
    return { ok: false, message: "Something went wrong and your message was not sent. Please try again in a moment." };
  } catch {
    return { ok: false, message: "We couldn\u2019t reach the server. Please check your connection and try again." };
  }
}