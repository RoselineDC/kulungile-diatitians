export type Slide = {
  eyebrow: string;
  title: string;
  copy: string;
  image: string;
  alt: string;
  href: string;
  cta: string;
};

// Body copy follows the hero specification: full stops only, no other punctuation.
export const heroSlides: Slide[] = [
  {
    eyebrow: "Kulungile Dietitians",
    title: "Nutrition that fits your life.",
    copy: "Kulungile Dietitians provides evidence based nutrition care that respects your health. your lifestyle. your culture. your preferences. and your personal goals. We help you make confident food choices that support a healthier and more balanced life.",
    image: "/hero/slide-1-approach.jpg",
    alt: "The dietitian in a professional clinic setting with fresh produce",
    href: "/about",
    cta: "Discover our approach",
  },
  {
    eyebrow: "Practical nutrition",
    title: "Build a balanced plate.",
    copy: "A balanced meal can include vegetables. protein. carbohydrates. healthy fats. and nourishing fluids. Understanding the role of each food group can help you create meals that support energy. wellbeing. enjoyment. and your individual nutritional needs.",
    image: "/hero/slide-2-balanced-plate (1).jpg",
    alt: "The dietitian presenting a colourful South African inspired meal to a small group",
    href: "/resources",
    cta: "Explore balanced nutrition",
  },
  {
    eyebrow: "Personalised care",
    title: "Your health is personal.",
    copy: "Your health journey is personal. Our nutrition guidance is shaped around your needs. your routine. your preferences. your medical background. and your goals. We provide practical support that can fit naturally into your everyday life.",
    image: "/hero/slide-3-personal-care.jpg",
    alt: "The dietitian consulting with a client at a table with fresh ingredients and a notebook",
    href: "/services",
    cta: "Explore personalised care",
  },
  {
    eyebrow: "Nutrition support",
    title: "Support for your next step.",
    copy: "Kulungile Dietitians offers thoughtful nutrition support for different stages of life. Our approach can help with everyday wellness. health goals. family nutrition. lifestyle changes. and specialised care that is guided by professional assessment.",
    image: "/hero/slide-4-life-support.jpg",
    alt: "The dietitian guiding a family of two adults and a child around a nourishing meal",
    href: "/services",
    cta: "View our services",
  },
  {
    eyebrow: "Sports nutrition",
    title: "Fuel your potential.",
    copy: "Sports nutrition can support training. performance. recovery. energy. strength. and overall wellbeing. Our guidance helps you understand how to fuel your body before activity. during demanding sessions. and after exercise while respecting your goals and individual needs.",
    image: "/hero/slide-5-sports-nutrition.jpg",
    alt: "An athlete preparing a nourishing meal after training with a water bottle nearby",
    href: "/services/business-sports",
    cta: "Explore sports nutrition",
  },
  {
    eyebrow: "Corporate wellness",
    title: "Healthier teams. Stronger workplaces.",
    copy: "Corporate wellness can help organisations create healthier and more informed working environments. Our nutrition talks. wellness sessions. and practical programmes support employees with realistic guidance that can improve everyday food choices. energy. wellbeing. and workplace engagement.",
    image: "/hero/slide-6-corporate-wellness.jpg",
    alt: "A workplace nutrition discussion with professional adults and a healthy snack display",
    href: "/services/business-sports",
    cta: "Explore corporate wellness",
  },
];
