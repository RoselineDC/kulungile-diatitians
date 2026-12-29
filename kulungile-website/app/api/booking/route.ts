import { NextResponse } from "next/server";
import { deliver } from "@/lib/forms/deliver";
import { normaliseBooking, validateBooking } from "@/lib/forms/validation";
import {
  CONSULTATION_FORMATS,
  CONSULTATION_TYPES,
  TIME_WINDOWS,
} from "@/components/contact/contactConfig";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const v = normaliseBooking(body);
  if (v.company) return NextResponse.json({ ok: true });

  // Allow today's date for server clocks that run behind the visitor's timezone.
  const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const errors = validateBooking(v, yesterday);
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "validation", errors }, { status: 400 });
  }

  const label = <T extends { id: string; label: string }>(list: readonly T[], id: string) =>
    list.find((i) => i.id === id)?.label ?? id;

  const result = await deliver({
    subject: `Booking REQUEST (not confirmed): ${v.name}`,
    replyTo: v.email,
    text: [
      "A visitor has REQUESTED an appointment. Nothing has been confirmed with them yet.",
      "",
      `Consultation: ${label(CONSULTATION_TYPES, v.consultationType)}`,
      `Listed fee: ${CONSULTATION_TYPES.find((t) => t.id === v.consultationType)?.price ?? "n/a"} (fee to be confirmed with the client)`,
      `Format: ${label(CONSULTATION_FORMATS, v.format)}`,
      `Preferred date: ${v.date}`,
      `Preferred time of day: ${label(TIME_WINDOWS, v.timeWindow)}`,
      "",
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      `Phone: ${v.phone}`,
      `Additional information: ${v.notes || "none"}`,
    ].join("\n"),
  });

  if (result.ok) return NextResponse.json({ ok: true });
  return NextResponse.json(
    { error: result.reason },
    { status: result.reason === "not_configured" ? 503 : 502 }
  );
}