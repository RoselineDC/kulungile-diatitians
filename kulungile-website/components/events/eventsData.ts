import type { StaticImageData } from "next/image";

import reach from "@/public/events/reach.jpeg";
import nutrition from "@/public/events/nutrition.png";
import salt from "@/public/events/s.png";
import breastfeed from "@/public/events/breastfeed.png";
import nutriWeek from "@/public/events/nutriWeek.png";

// `src` accepts a static import (StaticImageData) or a path string from /public.
export type Photo = { src: StaticImageData | string; alt: string; caption?: string };

export type CommunityEvent = {
  id: string;
  title: string;
  date: string;
  dateTime: string;
  venue: string;
  summary: string;
  details: string[];
  topics: string[];
  // Put files in public/events and add their paths to src. An empty src shows a placeholder.
  photos: Photo[];
};

const itireleng = "Itireleng Community Health Centre (CHC)";

export const events: CommunityEvent[] = [
  {
    id: "salt-hypertension",
    title: "Salt & Hypertension Awareness Day",
    date: "19 May 2026",
    dateTime: "2026-05-19",
    venue: itireleng,
    summary: "High blood pressure is an important public health concern, and nutrition plays a meaningful role in cardiovascular health.",
    details: [
      "Salt and Hypertension Awareness Day provided an opportunity to highlight the relationship between dietary salt intake and high blood pressure, while encouraging greater awareness of healthier eating habits.",
      "The activity forms part of Melissa’s involvement in community health education, helping bring attention to the importance of informed food choices and cardiovascular well-being.",
    ],
    topics: ["Understanding dietary salt", "Salt intake and blood pressure", "Informed food choices", "Nutrition and cardiovascular health"],
    photos: [{ src: salt, alt: "Salt and Hypertension Awareness Day photograph" }],
  },
  {
    id: "breastfeeding",
    title: "Breastfeeding Awareness Day",
    date: "29 May 2026",
    dateTime: "2026-05-29",
    venue: itireleng,
    summary: "Breastfeeding is an important part of maternal and infant health.",
    details: [
      "Awareness initiatives provide opportunities to promote informed conversations about breastfeeding, maternal nutrition and the support mothers need during their breastfeeding journey.",
      "Through her participation in Breastfeeding Awareness Day, Melissa contributed to an environment focused on raising awareness of breastfeeding and the importance of supporting mothers and infants.",
    ],
    topics: ["Breastfeeding awareness", "Maternal nutrition while breastfeeding", "Infant feeding and early nutrition", "Informed conversations and support for mothers"],
    photos: [{ src: breastfeed, alt: "Melissa beside a Breastfeeding Awareness display and Baby-Friendly certificate", caption: "Melissa at the Breastfeeding Awareness display" }],
  },
  {
    id: "nutrition-week",
    title: "Nutrition Week & Open Day",
    date: "20 October 2026",
    dateTime: "2026-10-20",
    venue: itireleng,
    summary: "Nutrition Week provides an opportunity to bring attention to the importance of healthy eating and nutrition education.",
    details: [
      "The Nutrition Week and Open Day activity created an occasion to highlight nutrition as an important part of everyday health and well-being.",
      "Through her participation, Melissa contributed to the broader goal of making nutrition knowledge more accessible and encouraging communities to think about their food choices and health.",
    ],
    topics: ["Balanced nutrition", "Everyday food choices", "Nutrition education and awareness", "Nutrition and general well-being"],
    photos: [{ src: nutriWeek, alt: "Nutrition Week and Open Day photograph" }],
  },
  {
    id: "diabetes",
    title: "Diabetes Awareness Day",
    date: "11 November 2026",
    dateTime: "2026-11-11",
    venue: "Hillbrow Community Health Centre (CHC)",
    summary: "Diabetes is a significant health concern that requires awareness, informed lifestyle choices and appropriate healthcare support.",
    details: [
      "Nutrition is an important part of diabetes prevention and management. Understanding food choices, balanced meals and healthy eating habits can help individuals make more informed decisions about their well-being.",
      "Through her participation in Diabetes Awareness Day, Melissa contributed to community health awareness by bringing attention to the relationship between nutrition and diabetes.",
    ],
    topics: ["Diabetes and nutrition", "The role of balanced meals", "Informed food choices", "Nutrition in diabetes management"],
    photos: [{ src: nutrition, alt: "Diabetes Awareness Day photograph" }],
  },
];

// Section photos, and gallery photos not yet matched to an event.
export const heroPhoto: Photo = { src: reach, alt: "Melissa at a community outreach activity" };
export const introPhoto: Photo = { src: nutrition, alt: "Community nutrition awareness" };
// Empty src on purpose: EventPhoto shows a "Photo to come" placeholder until you add an image.
export const importancePhoto: Photo = { src: reach, alt: "Community health education" };
export const generalPhotos: Photo[] = [
  { src: "/events/reach.jpeg", alt: "Melissa engaging with an audience at a healthcare facility", caption: "Melissa engaging with an audience at a healthcare facility" },
];