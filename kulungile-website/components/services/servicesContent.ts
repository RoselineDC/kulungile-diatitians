import type { StaticImageData } from "next/image";

export type ServiceImage = { src: StaticImageData | string; alt: string };

export type Service = {
  id: string;
  title: string;
  /** Short label for the navigation. */
  navLabel: string;
  intro: string;
  description: string;
  areas: string[];
  note?: string;
  link?: { label: string; href: string };
  image: ServiceImage;
};

/**
 * Photography: use approved Kulungile photos where possible, otherwise licensed imagery.
 * Never present stock models as Kulungile staff. For static imports, e.g.
 *   import heroImg from "@/public/services/hero.jpg";  // then `src: heroImg`
 */
export const SERVICES_HERO: ServiceImage = {
  src: "/service/reach.jpeg",
  alt: "A dietitian discussing a personalised nutrition approach with a client",
};

export const MOBILE_SECTION_IMAGE: ServiceImage = {
  src: "/service/reach.jpeg",
  alt: "A dietitian meeting a client at home for a nutrition consultation",
};

export const SERVICES: Service[] = [
  {
    id: "weight-management",
    title: "Weight Management",
    navLabel: "Weight Management",
    intro: "Building Healthier Habits for Lasting Wellbeing.",
    description:
      "Achieving and maintaining a healthy weight involves more than following a restrictive diet. We provide personalised nutrition guidance to help you develop healthier eating habits, work towards realistic goals and make sustainable lifestyle changes.",
    areas: [
      "Weight loss and weight gain support",
      "Nutrition guidance for overweight and obesity management",
      "Healthy eating and lifestyle guidance",
      "Behaviour change and nutrition counselling",
      "Practical meal planning suited to your preferences and routine",
    ],
    image: {
      src: "/service/for.jpg",
      alt: "A balanced, colourful meal of vegetables, grains and protein",
    },
  },
  {
    id: "medical-conditions",
    title: "Chronic Disease Management & Medical Nutrition Therapy",
    navLabel: "Chronic Disease Management",
    intro: "Nutrition Support Tailored to Your Health Needs.",
    description:
      "Nutrition can play an important role in the prevention and management of various health conditions. We provide individualised dietary guidance to help clients make informed food choices and manage their nutritional needs alongside their broader healthcare.",
    areas: [
      "Diabetes and blood sugar management",
      "Hypertension and high blood pressure",
      "High cholesterol and heart disease",
      "HIV and AIDS nutrition support",
      "Gout and arthritis",
      "Lung and liver diseases",
      "Anaemia",
      "Tuberculosis (TB)",
      "Oncology-related nutrition support",
      "Renal and kidney-related nutrition needs",
    ],
    note: "Recommendations are personalised and intended to complement, not replace, the care you receive from your doctor and other healthcare professionals.",
    image: {
      src: "/service/reach.jpeg",
      alt: "A dietitian reviewing nutrition guidance with a client",
    },
  },
  {
    id: "gut-health",
    title: "Digestive Health & Gastrointestinal Nutrition",
    navLabel: "Digestive Health",
    intro: "Supporting a Healthier Relationship With Food.",
    description:
      "Digestive concerns can affect your comfort, appetite and everyday eating habits. We offer personalised nutrition guidance to help you understand how food choices may affect your digestive health and support your nutritional needs.",
    areas: [
      "Constipation and diarrhoea",
      "Irritable Bowel Syndrome (IBS)",
      "Peptic ulcers",
      "Nausea and vomiting",
      "Poor appetite",
      "Food allergies and intolerances",
      "Individualised dietary guidance for digestive concerns",
    ],
    image: {
      src: "/service/Eat.jpg",
      alt: "Fresh vegetables and whole foods arranged on a table",
    },
  },
  {
    id: "maternal-child",
    title: "Maternal, Infant & Child Nutrition",
    navLabel: "Maternal & Child Nutrition",
    intro: "Nourishment and Guidance Through Every Stage of Growth.",
    description:
      "Nutrition is important throughout pregnancy, motherhood, infancy and childhood. We support mothers, babies and young children with practical nutrition guidance that considers their changing nutritional needs.",
    areas: [
      "Preconception nutrition guidance",
      "Nutrition during pregnancy",
      "Postpartum nutrition support",
      "Breastfeeding and lactation nutrition",
      "Infant feeding guidance",
      "Introduction of complementary foods",
      "Infant and young child nutrition",
    ],
    image: {
      src: "/service/Feeding.jpg",
      alt: "A mother feeding her young child at home",
    },
  },
  {
    id: "sports-nutrition",
    title: "Sports & Performance Nutrition",
    navLabel: "Sports Nutrition",
    intro: "Fuel Your Body for Performance, Recovery and Everyday Activity.",
    description:
      "Nutrition plays an important role in physical performance, energy levels and recovery. We provide nutrition guidance to help individuals and athletes understand their nutritional requirements and make choices that support their activity levels and goals.",
    areas: [
      "Sports nutrition assessments",
      "Performance-focused meal planning",
      "Nutrition for training and recovery",
      "Body composition and nutrition goals",
      "General nutrition guidance for athletes and active individuals",
    ],
    link: { label: "Group and sports team arrangements", href: "/services/fees#group-programmes" },
    image: {
      src: "/service/sport.jpg",
      alt: "An athlete preparing a healthy meal after training",
    },
  },
  {
    id: "specialised-dietary-planning",
    title: "Specialised Dietary Planning",
    navLabel: "Specialised Dietary Planning",
    intro: "Nutrition Plans Designed Around Your Individual Needs.",
    description:
      "There is no single eating plan that works for everyone. We provide personalised dietary planning that considers your health requirements, food preferences, lifestyle and nutritional goals.",
    areas: [
      "Individualised meal plans",
      "Vegetarian and vegan dietary planning",
      "Therapeutic dietary approaches",
      "Family nutrition planning",
      "Nutrition guidance for specific lifestyle and health requirements",
    ],
    image: {
      src: "/service/meal.jpg",
      alt: "Balanced meals prepared for a week of healthy eating",
    },
  },
  {
    id: "nutrition-wellness",
    title: "Nutrition Counselling & Wellness",
    navLabel: "Nutrition Counselling & Wellness",
    intro: "Making Informed Food Choices for a Healthier Lifestyle.",
    description:
      "Small, practical changes can make a meaningful difference to everyday eating habits. Through nutrition counselling and education, we help individuals and families build a better understanding of food and develop healthier routines.",
    areas: [
      "One-on-one nutrition counselling",
      "Personalised healthy eating guidance",
      "Nutrition education",
      "Healthy eating workshops",
      "Preventive nutrition and wellness guidance",
      "Support for workplace nutrition and employee wellness initiatives",
    ],
    image: {
      src: "/service/reach.jpeg",
      alt: "A dietitian and client in conversation during a nutrition counselling session",
    },
  },
  {
    id: "business-sports",
    title: "Business, Workplace & Corporate Nutrition",
    navLabel: "Business & Corporate Nutrition",
    intro: "Creating Healthier Environments Through Nutrition Education.",
    description:
      "We also offer nutrition support for organisations seeking to encourage healthier lifestyles and improve nutrition awareness within their teams and communities.",
    areas: [
      "Workplace nutrition initiatives",
      "Employee wellness programmes",
      "Corporate nutrition talks and education",
      "Group nutrition sessions",
      "Nutrition programmes for organisations and teams",
    ],
    note: "For organisations and sports teams, arrangements can be discussed according to their specific requirements.",
    link: { label: "Learn more about group and corporate arrangements", href: "/services/fees#corporate-programmes" },
    image: {
      src: "/service/collegue.png",
      alt: "Colleagues taking part in a workplace nutrition session",
    },
  },
];