import { NextResponse } from "next/server";
import { deliver } from "@/lib/forms/deliver";
import { normaliseContact, validateContact } from "@/lib/forms/validation";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const v = normaliseContact(body);
  if (v.company) return NextResponse.json({ ok: true }); // honeypot: bots get a silent no-op

  const errors = validateContact(v);
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "validation", errors }, { status: 400 });
  }

  const result = await deliver({
    subject: `Website enquiry (${v.enquiryType}): ${v.subject}`,
    replyTo: v.email,
    text: [
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      `Phone: ${v.phone || "not provided"}`,
      `Enquiry type: ${v.enquiryType}`,
      `Subject: ${v.subject}`,
      "",
      v.message,
    ].join("\n"),
  });

  if (result.ok) return NextResponse.json({ ok: true });
  return NextResponse.json(
    { error: result.reason },
    { status: result.reason === "not_configured" ? 503 : 502 }
  );
}