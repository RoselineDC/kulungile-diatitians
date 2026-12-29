"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  CONSULTATION_FORMATS,
  CONSULTATION_TYPES,
  ROUTES,
  TIME_WINDOWS,
} from "@/components/contact/contactConfig";
import {
  Honeypot,
  TextAreaField,
  TextField,
  primaryButton,
  secondaryButton,
} from "@/components/contact/FormFields";
import { postForm } from "@/lib/forms/submit";
import {
  emptyBooking,
  validateBooking,
  validateBookingStep,
  type BookingErrors,
  type BookingValues,
} from "@/lib/forms/validation";

const STEPS = ["Consultation", "Format", "Date & time", "Your details", "Review"] as const;
type Status = "idle" | "submitting" | "success" | "error";

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function Choice({
  name,
  value,
  checked,
  onChange,
  title,
  description,
  price,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: (v: string) => void;
  title: string;
  description?: string;
  price?: string;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-4 rounded-2xl border border-forest/20 bg-white p-5 motion-safe:transition-colors hover:border-leaf has-[:checked]:border-forest has-[:checked]:bg-mist has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-leaf">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="mt-1 h-4 w-4 shrink-0 accent-[#14421A]"
      />
      <span className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="min-w-0">
          <span className="block font-medium text-forest">{title}</span>
          {description ? <span className="mt-1 block text-sm leading-relaxed text-forest/70">{description}</span> : null}
        </span>
        {price ? <span className="shrink-0 font-serif text-lg text-forest">{price}</span> : null}
      </span>
    </label>
  );
}

function Group({
  legend,
  error,
  id,
  children,
}: {
  legend: string;
  error?: string;
  id: string;
  children: ReactNode;
}) {
  return (
    <fieldset aria-describedby={error ? `${id}-error` : undefined} aria-invalid={error ? true : undefined}>
      <legend className="mb-3 text-sm font-medium text-forest">{legend}</legend>
      <div className="grid gap-3">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-red-700">{error}</p>
      ) : null}
    </fieldset>
  );
}

export default function BookingFlow() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const [step, setStep] = useState(1);
  const [values, setValues] = useState<BookingValues>(emptyBooking);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const t = new Date();
    t.setDate(t.getDate() + 1);
    setMinDate(iso(t));
  }, []);

  // Move focus to the step heading when the step changes (keyboard + screen reader friendly).
  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
    moved.current = true;
  }, [step, status === "success"]);

  const set = (key: keyof BookingValues) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  function goNext() {
    const found = validateBookingStep(step, values, minDate);
    setErrors(found);
    if (Object.keys(found).length) {
      setTimeout(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 0);
      return;
    }
    setStep((s) => s + 1);
  }

  async function submit() {
    if (status === "submitting") return;
    const found = validateBooking(values, minDate);
    if (Object.keys(found).length) {
      setErrors(found);
      const firstStep = [1, 2, 3, 4].find((s) => Object.keys(validateBookingStep(s, values, minDate)).length);
      if (firstStep) setStep(firstStep);
      return;
    }
    setStatus("submitting");
    setServerError("");
    const result = await postForm("/api/booking", values);
    if (result.ok) setStatus("success");
    else {
      setStatus("error");
      setServerError(result.message);
    }
  }

  const selectedType = CONSULTATION_TYPES.find((t) => t.id === values.consultationType);
  const typeLabel = selectedType ? `${selectedType.label} (${selectedType.price})` : "";
  const formatLabel = CONSULTATION_FORMATS.find((f) => f.id === values.format)?.label ?? "";
  const timeLabel = TIME_WINDOWS.find((t) => t.id === values.timeWindow)?.label ?? "";
  const dateLabel = values.date
    ? new Date(`${values.date}T00:00:00`).toLocaleDateString("en-ZA", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  /* ------------------------------ Success ------------------------------ */
  if (status === "success") {
    return (
      <div role="status" className="rounded-3xl border border-leaf/30 bg-mist p-8 text-center sm:p-12">
        <h2 ref={headingRef} tabIndex={-1} className="font-serif text-3xl font-semibold text-forest outline-none">
          Your booking request has been sent
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-forest/80">
          Thank you, {values.name.split(" ")[0]}. This is a <strong>request</strong>, not a confirmed appointment.
          We&rsquo;ll contact you at {values.email} or {values.phone} to confirm a time that works.
        </p>
        <Link href="/" className={`${secondaryButton} mt-8`}>Back to home</Link>
      </div>
    );
  }

  /* ------------------------------- Steps ------------------------------- */
  const summary: { label: string; value: string; step: number }[] = [
    { label: "Consultation", value: typeLabel, step: 1 },
    { label: "Format", value: formatLabel, step: 2 },
    { label: "Preferred date", value: dateLabel, step: 3 },
    { label: "Preferred time of day", value: timeLabel, step: 3 },
    { label: "Name", value: values.name, step: 4 },
    { label: "Email", value: values.email, step: 4 },
    { label: "Phone", value: values.phone, step: 4 },
    { label: "Additional information", value: values.notes || "None", step: 4 },
  ];

  return (
    <div>
      {/* Progress */}
      <nav aria-label="Booking progress">
        <p className="text-sm font-medium text-forest/70 sm:hidden">
          Step {step} of {STEPS.length}: {STEPS[step - 1]}
        </p>
        <ol className="mt-3 flex items-center sm:mt-0">
          {STEPS.map((label, i) => {
            const n = i + 1;
            const done = n < step;
            const current = n === step;
            return (
              <li key={label} className="flex flex-1 items-center last:flex-none" aria-current={current ? "step" : undefined}>
                <span className="flex items-center gap-2">
                  <span
                    className={[
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                      done || current
                        ? "bg-gradient-to-br from-[#102f16] via-[#14421A] to-[#25442b] text-white"
                        : "border border-forest/30 text-forest/60",
                    ].join(" ")}
                  >
                    <span aria-hidden="true">{done ? "✓" : n}</span>
                    <span className="sr-only">{done ? `Step ${n} completed: ` : `Step ${n}: `}{label}</span>
                  </span>
                  <span className={`hidden text-sm sm:inline ${current ? "font-medium text-forest" : "text-forest/60"}`}>
                    {label}
                  </span>
                </span>
                {n < STEPS.length ? (
                  <span aria-hidden="true" className={`mx-2 h-px flex-1 sm:mx-3 ${done ? "bg-forest" : "bg-forest/20"}`} />
                ) : null}
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="mt-8 rounded-3xl border border-forest/15 bg-white p-6 sm:p-10">
        <h2 ref={headingRef} tabIndex={-1} className="font-serif text-2xl font-semibold text-forest outline-none sm:text-3xl">
          {["Choose your consultation", "Choose your preferred format", "Choose a preferred date and time", "Your details", "Review your request"][step - 1]}
        </h2>

        <div className="mt-6 space-y-6">
          {step === 1 && (
            <Group legend="Consultation type" id="consultationType" error={errors.consultationType}>
              {CONSULTATION_TYPES.map((t) => (
                <Choice key={t.id} name="consultationType" value={t.id} checked={values.consultationType === t.id}
                  onChange={set("consultationType")} title={t.label} description={t.description} price={t.price} />
              ))}
            </Group>
          )}
          {step === 1 && (
            <p className="text-sm leading-relaxed text-forest/70">
              Prices are starting fees for in-person consultations. The practice confirms the applicable fee with
              you before confirming your appointment. Fees for online consultations are communicated during the
              booking process.
            </p>
          )}

          {step === 2 && (
            <Group legend="How would you like to meet?" id="format" error={errors.format}>
              {CONSULTATION_FORMATS.map((f) => (
                <Choice key={f.id} name="format" value={f.id} checked={values.format === f.id}
                  onChange={set("format")} title={f.label} />
              ))}
            </Group>
          )}

          {step === 3 && (
            <>
              <p className="rounded-xl bg-mist px-4 py-3 text-sm text-forest/80">
                These are your <strong>preferences</strong>. We don&rsquo;t show live availability, so your
                appointment is only confirmed once we contact you.
              </p>
              <TextField id="date" label="Preferred date" type="date" required min={minDate || undefined}
                value={values.date} onChange={set("date")} error={errors.date} />
              <Group legend="Preferred time of day" id="timeWindow" error={errors.timeWindow}>
                {TIME_WINDOWS.map((t) => (
                  <Choice key={t.id} name="timeWindow" value={t.id} checked={values.timeWindow === t.id}
                    onChange={set("timeWindow")} title={t.label} />
                ))}
              </Group>
            </>
          )}

          {step === 4 && (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField id="name" label="Full name" required autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
                <TextField id="phone" label="Phone number" type="tel" inputMode="tel" required autoComplete="tel" value={values.phone} onChange={set("phone")} error={errors.phone} />
              </div>
              <TextField id="email" label="Email address" type="email" inputMode="email" required autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
              <TextAreaField id="notes" label="Anything else we should know?" rows={4} value={values.notes} onChange={set("notes")}
                hint="Optional. Please don’t include detailed medical information here. Your dietitian will discuss this with you in your consultation." />
              <Honeypot value={values.company} onChange={set("company")} />
            </>
          )}

          {step === 5 && (
            <>
              <dl className="divide-y divide-forest/10 border-y border-forest/10">
                {summary.map((row) => (
                  <div key={row.label} className="flex items-start justify-between gap-4 py-3.5">
                    <div className="min-w-0">
                      <dt className="text-sm text-forest/60">{row.label}</dt>
                      <dd className="mt-0.5 break-words font-medium text-forest">{row.value}</dd>
                    </div>
                    <button type="button" onClick={() => setStep(row.step)}
                      className="shrink-0 rounded-sm py-1 text-sm font-medium text-leaf underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-leaf">
                      Edit<span className="sr-only"> {row.label}</span>
                    </button>
                  </div>
                ))}
              </dl>
              <p className="text-sm text-forest/70">
                Submitting sends a <strong>booking request</strong>. Your appointment is not confirmed until
                the practice contacts you.
              </p>
              {status === "error" ? (
                <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">{serverError}</p>
              ) : null}
            </>
          )}
        </div>

        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          {step > 1 ? (
            <button type="button" onClick={() => { setErrors({}); setStep(step - 1); }} className={secondaryButton}>Back</button>
          ) : <span />}
          {step < 5 ? (
            <button type="button" onClick={goNext} className={primaryButton}>Continue</button>
          ) : (
            <button type="button" onClick={submit} disabled={status === "submitting"} className={primaryButton}>
              {status === "submitting" ? "Sending…" : "Send Booking Request"}
            </button>
          )}
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-forest/70">
        Have a question first? <Link href={ROUTES.contact} className="font-medium text-forest underline underline-offset-4 hover:text-leaf">Contact us</Link>.
      </p>
    </div>
  );
}