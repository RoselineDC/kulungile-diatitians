import {
  FaBaby,
  FaChild,
  FaClipboardList,
  FaHeartbeat,
  FaUsers,
  FaUtensils,
} from "react-icons/fa";
import Reveal from "./Reveal";
import { BRAND_GRADIENT } from "./aboutContent";

const AREAS = [
  {
    title: "Maternal and Infant Nutrition",
    description:
      "Guidance for mothers and babies, from maternal nutrition and breastfeeding counselling to complementary feeding as infants begin solid foods.",
    Icon: FaBaby,
  },
  {
    title: "Child Growth Monitoring and Nutrition",
    description:
      "Growth monitoring and early childhood development screening, with practical nutrition guidance that supports children as they grow.",
    Icon: FaChild,
  },
  {
    title: "Malnutrition Prevention and Management",
    description:
      "Experience in identifying nutritional concerns early, including vitamin A supplementation monitoring and appropriate feeding for infants and children.",
    Icon: FaUtensils,
  },
  {
    title: "Chronic Disease Nutrition",
    description:
      "Nutrition counselling for people living with conditions such as diabetes, hypertension and heart disease, alongside diet planning for older adults.",
    Icon: FaHeartbeat,
  },
  {
    title: "Nutritional Assessment and Counselling",
    description:
      "Understanding each person’s health background, eating habits and circumstances before offering practical, individual counselling.",
    Icon: FaClipboardList,
  },
  {
    title: "Community Nutrition Promotion",
    description:
      "Nutrition education and awareness campaigns that bring healthy-eating information to individuals, families and communities.",
    Icon: FaUsers,
  },
];

export default function AboutFocus() {
  return (
    <section
      aria-labelledby="about-focus-heading"
      className="bg-paper py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-leaf">
            Areas of Focus
          </p>
          <h2
            id="about-focus-heading"
            className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl"
          >
            Supporting Health Through Nutrition
          </h2>
          <p className="mt-5 text-base leading-relaxed text-forest/75 sm:text-lg">
            The areas of professional experience Melissa brings to her work.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map(({ title, description, Icon }, i) => (
            <li key={title} className="border-t border-forest/15 pt-6">
              <Reveal delay={(i % 3) * 80}>
                <span
                  aria-hidden="true"
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${BRAND_GRADIENT} text-white`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-forest sm:text-2xl">
                  {title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-forest/75 sm:text-base">
                  {description}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}