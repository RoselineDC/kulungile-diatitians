import {
  CONSULTATION_FORMATS,
  CONSULTATION_TYPES,
  ENQUIRY_TYPES,
  TIME_WINDOWS,
} from "@/components/contact/contactConfig";

/** Shared by the browser forms and the API routes. */

export const str = (v: unknown, max = 5000): string =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const validPhone = (v: string) =>
  /^[+\d][\d\s()-]*$/.test(v) && v.replace(/\D/g, "").length >= 7;

/* ------------------------------ Contact -------------------------------- */

export type ContactValues = {
  name: string;
  email: string;
  phone: string;
  enquiryType: string;
  subject: string;
  message: string;
  company: string; // honeypot, must stay empty
};
export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export const emptyContact: ContactValues = {
  name: "",
  email: "",
  phone: "",
  enquiryType: "",
  subject: "",
  message: "",
  company: "",
};

export function normaliseContact(b: unknown): ContactValues {
  const o = (b ?? {}) as Record<string, unknown>;
  return {
    name: str(o.name, 100),
    email: str(o.email, 150),
    phone: str(o.phone, 30),
    enquiryType: str(o.enquiryType, 60),
    subject: str(o.subject, 150),
    message: str(o.message, 2000),
    company: str(o.company, 100),
  };
}

export function validateContact(v: ContactValues): ContactErrors {
  const e: ContactErrors = {};
  if (!v.name) e.name = "Please enter your full name.";
  if (!v.email) e.email = "Please enter your email address.";
  else if (!EMAIL.test(v.email)) e.email = "Please enter a valid email address.";
  if (v.phone && !validPhone(v.phone)) e.phone = "Please enter a valid phone number.";
  if (!v.enquiryType) e.enquiryType = "Please choose an enquiry type.";
  else if (!(ENQUIRY_TYPES as readonly string[]).includes(v.enquiryType))
    e.enquiryType = "Please choose one of the listed enquiry types.";
  if (!v.subject) e.subject = "Please add a subject.";
  if (!v.message) e.message = "Please write your message.";
  else if (v.message.length < 10) e.message = "Please add a little more detail (at least 10 characters).";
  return e;
}

/* ------------------------------ Booking -------------------------------- */

export type BookingValues = {
  consultationType: string;
  format: string;
  date: string; // YYYY-MM-DD
  timeWindow: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  company: string; // honeypot
};
export type BookingErrors = Partial<Record<keyof BookingValues, string>>;

export const emptyBooking: BookingValues = {
  consultationType: "",
  format: "",
  date: "",
  timeWindow: "",
  name: "",
  email: "",
  phone: "",
  notes: "",
  company: "",
};

export function normaliseBooking(b: unknown): BookingValues {
  const o = (b ?? {}) as Record<string, unknown>;
  return {
    consultationType: str(o.consultationType, 60),
    format: str(o.format, 30),
    date: str(o.date, 10),
    timeWindow: str(o.timeWindow, 20),
    name: str(o.name, 100),
    email: str(o.email, 150),
    phone: str(o.phone, 30),
    notes: str(o.notes, 1000),
    company: str(o.company, 100),
  };
}

const todayIso = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export function validateBookingStep(step: number, v: BookingValues, minDate?: string): BookingErrors {
  const e: BookingErrors = {};
  if (step === 1 && !CONSULTATION_TYPES.some((t) => t.id === v.consultationType))
    e.consultationType = "Please choose a consultation.";
  if (step === 2 && !CONSULTATION_FORMATS.some((f) => f.id === v.format))
    e.format = "Please choose how you would like to meet.";
  if (step === 3) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v.date) || Number.isNaN(Date.parse(v.date)))
      e.date = "Please choose a preferred date.";
    else if (v.date < (minDate || todayIso()))
      e.date = "Please choose a date in the future.";
    if (!TIME_WINDOWS.some((t) => t.id === v.timeWindow))
      e.timeWindow = "Please choose a preferred time of day.";
  }
  if (step === 4) {
    if (!v.name) e.name = "Please enter your full name.";
    if (!v.email) e.email = "Please enter your email address.";
    else if (!EMAIL.test(v.email)) e.email = "Please enter a valid email address.";
    if (!v.phone) e.phone = "Please enter your phone number.";
    else if (!validPhone(v.phone)) e.phone = "Please enter a valid phone number.";
  }
  return e;
}

export function validateBooking(v: BookingValues, minDate?: string): BookingErrors {
  return {
    ...validateBookingStep(1, v),
    ...validateBookingStep(2, v),
    ...validateBookingStep(3, v, minDate),
    ...validateBookingStep(4, v),
  };
}