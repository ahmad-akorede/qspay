import type { NavItem } from "@/types";

export const MAIN_NAVIGATION: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Personal Banking",
    children: [
      {
        label: "Savings Account",
        description: "Build a consistent savings habit with accessible everyday savings.",
        href: "/savings#savings-account",
      },
      {
        label: "Target Savings",
        description: "Save purposefully towards personal and business milestones.",
        href: "/savings#target-savings",
      },
      {
        label: "Thrift Savings",
        description: "Develop a disciplined savings culture through structured contributions.",
        href: "/savings#thrift-savings",
      },
      {
        label: "Personal Loans",
        description: "Explore financing support for important personal financial needs.",
        href: "/loans#personal-loans",
      },
    ],
  },
  {
    label: "Business Banking",
    children: [
      {
        label: "Business Savings",
        description: "Structured savings solutions tailored for traders and small businesses.",
        href: "/savings#business-savings",
      },
      {
        label: "Business Loans",
        description: "Strengthen working capital and support new business opportunities.",
        href: "/loans#business-loans",
      },
      {
        label: "Asset Financing",
        description: "Acquire essential laptops, electronics, and productive business equipment.",
        href: "/asset-financing",
        badge: "Popular",
      },
    ],
  },
  {
    label: "About Us",
    href: "/about",
  },
  {
    label: "Contact Us",
    href: "/contact",
  },
];

export const FOOTER_LINKS = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Services", href: "/#financial-solutions" },
    { label: "Contact Us", href: "/contact" },
  ],
  personalBanking: [
    { label: "Savings", href: "/savings#savings-account" },
    { label: "Target Savings", href: "/savings#target-savings" },
    { label: "Thrift Savings", href: "/savings#thrift-savings" },
    { label: "Personal Loans", href: "/loans#personal-loans" },
  ],
  businessBanking: [
    { label: "Business Loans", href: "/loans#business-loans" },
    { label: "Asset Financing", href: "/asset-financing" },
    { label: "Business Savings", href: "/savings#business-savings" },
  ],
  support: [
    { label: "FAQs", href: "/faq" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms and Conditions", href: "/terms" },
  ],
} as const;
