/**
 * Published consultation fees: the single source for the Fees page AND the Booking page.
 * Prices are "from" (starting) prices. Edit here to update both pages.
 */
export type Fee = {
  id: string;
  name: string;
  from: string; // e.g. "R750"
  unit?: string; // e.g. "per session"
  details: string[]; // duration, format, suitability
  includes: string[];
};

export const FEES: Fee[] = [
  {
    id: "first-consultation",
    name: "First Consultation",
    from: "R750",
    unit: "per session",
    details: ["60 minutes", "In person", "All conditions"],
    includes: [
      "Nutritional assessment (body composition, dietary history and habits, and clinical signs)",
      "Nutrition counselling and management",
      "Personalised meal plan and diet sheet",
      "Recipes",
      "Goal and habit tracker",
    ],
  },
  {
    id: "follow-up-consultation",
    name: "Follow-Up Consultation",
    from: "R400",
    details: ["60 minutes", "In person", "All conditions"],
    includes: [
      "Body composition tracking",
      "Meal plan adjustments if needed",
      "Habit and goal tracking",
      "Coaching and support",
    ],
  },
];

export const priceLabel = (f: Fee) => `From ${f.from}${f.unit ? ` ${f.unit}` : ""}`;