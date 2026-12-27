"use client";

import { useRef, useState, type FormEvent } from "react";
import { postForm } from "@/lib/forms/submit";
import {
  emptyContact,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "@/lib/forms/validation";
import { ENQUIRY_TYPES } from "./contactConfig";
import {
  Honeypot,
  SelectField,
  TextAreaField,
  TextField,
  primaryButton,
  secondaryButton,
} from "./FormFields";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm({ initialEnquiryType = "" }: { initialEnquiryType?: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<ContactValues>({ ...emptyContact, enquiryType: initialEnquiryType });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  const set = (key: keyof ContactValues) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;

    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus("idle");
      setTimeout(
        () => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
        0
      );
      return;
    }

    setStatus("submitting");
    setServerError("");
    const result = await postForm("/api/contact", values);
    if (result.ok) {
      setStatus("success");
      setValues(emptyContact);
    } else {
      setStatus("error");
      setServerError(result.message);
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-leaf/30 bg-mist p-8 text-center">
        <h3 className="font-serif text-2xl font-semibold text-forest">Thank you. Your message has been sent.</h3>
        <p className="mt-3 text-forest/80">
          We&rsquo;ve received your enquiry and will reply using the email address you provided.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className={`${secondaryButton} mt-6`}>
          Send another message
        </button>
      </div>
    );
  }

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative space-y-5" aria-describedby="contact-form-note">
      <p id="contact-form-note" className="text-sm text-forest/65">
        Fields marked <span className="text-red-700">*</span> are required. Please don&rsquo;t include sensitive medical details in this form.
      </p>

      {errorCount > 0 ? (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          Please fix the {errorCount === 1 ? "field" : `${errorCount} fields`} highlighted below.
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField id="name" label="Full name" required autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
        <TextField id="email" label="Email address" type="email" inputMode="email" required autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
        <TextField id="phone" label="Phone number" type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} error={errors.phone} />
        <SelectField id="enquiryType" label="Enquiry type" required options={ENQUIRY_TYPES} value={values.enquiryType} onChange={set("enquiryType")} error={errors.enquiryType} />
      </div>
      <TextField id="subject" label="Subject" required value={values.subject} onChange={set("subject")} error={errors.subject} />
      <TextAreaField id="message" label="Message" required rows={6} value={values.message} onChange={set("message")} error={errors.message} />

      <Honeypot value={values.company} onChange={set("company")} />

      {status === "error" ? (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">{serverError}</p>
      ) : null}

      <button type="submit" disabled={status === "submitting"} className={`${primaryButton} w-full sm:w-auto`}>
        {status === "submitting" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}