export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const navItems: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Programmes", href: "/services/programmes" },
      { label: "Fees", href: "/services/fees" },
      { label: "Medical Aid", href: "/services/medical-aid" },
      { label: "For Business & Sports", href: "/services/business-sports" },
    ],
  },
  { label: "Products", href: "/products" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

// Book Now goes to the contact page until the booking pop-up is built
export const bookHref = "/contact";

// Add the practice number: country code first, digits only
export const whatsappNumber = "";