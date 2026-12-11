export type ProductCategory = "savings" | "financing";

export type ProductIconName =
  | "PiggyBank"
  | "Repeat"
  | "Target"
  | "Wallet"
  | "Briefcase"
  | "Laptop";

export interface FinancialProduct {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: ProductCategory;
  categoryLabel: string;
  audience: "personal" | "business" | "both";
  icon: ProductIconName;
  shortDescription: string;
  fullDescription: string;
  href: string;
  highlights: string[];
  suitableFor: string[];
}

export interface NavChildItem {
  label: string;
  description: string;
  href: string;
  badge?: string;
}

export interface NavItem {
  label: string;
  href?: string;
  children?: NavChildItem[];
}

export interface FaqItem {
  id: string;
  category: "Savings" | "Loans" | "Asset Financing" | "General & Support";
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  customerCategory: string;
  location: string;
  isPlaceholder: boolean;
}
