import type { FinancialProduct } from "@/types";

export const FINANCIAL_PRODUCTS: FinancialProduct[] = [
  {
    id: "savings-account",
    slug: "savings-account",
    title: "Savings Account",
    shortTitle: "Savings Account",
    category: "savings",
    categoryLabel: "Savings Solution",
    audience: "both",
    icon: "PiggyBank",
    shortDescription:
      "Build a consistent savings habit with accessible savings solutions.",
    fullDescription:
      "Designed for individuals, traders, and small business owners who want a dependable, well-structured way to set funds aside for everyday security and future plans.",
    href: "/savings#savings-account",
    highlights: [
      "Accessible account onboarding with dedicated support",
      "Designed for consistent personal and business cash reserves",
      "Clear guidance on account structure and operating terms during onboarding",
      "Backed by a customer-focused microfinance team in Ikeja",
    ],
    suitableFor: [
      "Salary earners and young professionals",
      "Traders and retail merchants in Computer Village and across Lagos",
      "Small business owners separating operating funds from reserves",
    ],
  },
  {
    id: "thrift-savings",
    slug: "thrift-savings",
    title: "Thrift Savings",
    shortTitle: "Thrift Savings",
    category: "savings",
    categoryLabel: "Savings Solution",
    audience: "both",
    icon: "Repeat",
    shortDescription:
      "Develop a disciplined savings culture through structured thrift contributions.",
    fullDescription:
      "A modern, professionally managed approach to periodic thrift contributions — giving traders, artisans, and individuals the discipline of regular saving within a credible institutional framework.",
    href: "/savings#thrift-savings",
    highlights: [
      "Structured contribution schedules aligned with your income cycle",
      "Professional record-keeping and institutional accountability",
      "Encourages steady capital accumulation over time",
      "Personalised guidance from our relationship team",
    ],
    suitableFor: [
      "Daily and weekly income earners",
      "Electronics merchants, market traders, and service providers",
      "Individuals seeking structured savings discipline",
    ],
  },
  {
    id: "target-savings",
    slug: "target-savings",
    title: "Target Savings",
    shortTitle: "Target Savings",
    category: "savings",
    categoryLabel: "Savings Solution",
    audience: "both",
    icon: "Target",
    shortDescription:
      "Save towards specific personal and business goals with a structured savings plan.",
    fullDescription:
      "Set a clear financial objective — whether business expansion, new equipment, education, or personal projects — and build towards it systematically with a dedicated target plan.",
    href: "/savings#target-savings",
    highlights: [
      "Goal-oriented saving structure for clear milestones",
      "Suitable for inventory restocking, equipment upgrades, or personal projects",
      "Helps protect dedicated goal funds from everyday spending",
      "Flexible planning support from our Ikeja advisory team",
    ],
    suitableFor: [
      "Entrepreneurs planning inventory or store expansion",
      "Individuals saving towards electronics, education, or rent",
      "Professionals working towards specific annual financial goals",
    ],
  },
  {
    id: "personal-loans",
    slug: "personal-loans",
    title: "Personal Loans",
    shortTitle: "Personal Loans",
    category: "financing",
    categoryLabel: "Financing Solution",
    audience: "personal",
    icon: "Wallet",
    shortDescription:
      "Access financing to meet important personal financial needs.",
    fullDescription:
      "Structured personal financing designed to help creditworthy individuals bridge important life expenses with clarity, transparent guidance, and responsible repayment planning.",
    href: "/loans#personal-loans",
    highlights: [
      "Clear explanation of eligibility criteria and documentation before application",
      "Structured around responsible personal budgeting",
      "Dedicated support from enquiry through onboarding",
      "Transparent terms communicated prior to commitment",
    ],
    suitableFor: [
      "Individuals managing planned personal expenses",
      "Professionals seeking structured personal financing support",
      "Existing customers looking to discuss financing options",
    ],
  },
  {
    id: "business-loans",
    slug: "business-loans",
    title: "Business Loans",
    shortTitle: "Business Loans",
    category: "financing",
    categoryLabel: "Financing Solution",
    audience: "business",
    icon: "Briefcase",
    shortDescription:
      "Get financial support to strengthen your business and pursue new opportunities.",
    fullDescription:
      "Practical financing built for entrepreneurs, technology traders, and small enterprises looking to strengthen working capital, restock inventory, and capture commercial growth opportunities.",
    href: "/loans#business-loans",
    highlights: [
      "Tailored to the practical realities of SMEs and commercial traders",
      "Supports inventory restocking and business expansion initiatives",
      "Consultative assessment with our business banking team",
      "Clear documentation and onboarding guidance",
    ],
    suitableFor: [
      "Technology and electronics merchants in Computer Village and Lagos",
      "Growing SMEs seeking working capital support",
      "Registered traders and service-based entrepreneurs",
    ],
  },
  {
    id: "asset-financing",
    slug: "asset-financing",
    title: "Asset Financing",
    shortTitle: "Asset Financing",
    category: "financing",
    categoryLabel: "Financing Solution",
    audience: "both",
    icon: "Laptop",
    shortDescription:
      "Explore financing options to acquire essential equipment, electronics and other productive assets.",
    fullDescription:
      "Acquire the computers, business equipment, electronics, and productive tools you need to move your ambitions forward without waiting indefinitely to pay upfront.",
    href: "/asset-financing",
    highlights: [
      "Focused on productive business equipment, laptops, and electronics",
      "Ideal for Computer Village ecosystem merchants, creatives, and SMEs",
      "Structured enquiry and assessment process with our financing team",
      "Helps individuals and businesses upgrade operational capacity",
    ],
    suitableFor: [
      "Professionals and entrepreneurs needing laptops and computing tools",
      "Small businesses acquiring commercial equipment and office hardware",
      "Merchants and technicians upgrading productive work tools",
    ],
  },
];

export const TRUST_INDICATORS = [
  {
    title: "Customer-Focused Financial Services",
    description: "Practical solutions structured around real personal and business goals.",
  },
  {
    title: "Accessible Savings Solutions",
    description: "Everyday savings, thrift contributions, and goal-based target plans.",
  },
  {
    title: "Flexible Financing Options",
    description: "Personal loans, business loans, and productive asset financing.",
  },
  {
    title: "Dedicated Customer Support",
    description: "Approachable guidance from our team in Computer Village, Ikeja.",
  },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Customer-Centred Service",
    description:
      "We take time to understand your personal or business objectives so we can guide you towards the most suitable financial option.",
  },
  {
    title: "Accessible Financial Solutions",
    description:
      "Straightforward onboarding and clear communication make our services practical for individuals, traders, and growing enterprises.",
  },
  {
    title: "Flexible Savings Options",
    description:
      "Choose from everyday Savings Accounts, structured Thrift Savings, or goal-driven Target Savings built around your cash flow.",
  },
  {
    title: "Financing Opportunities",
    description:
      "Explore Personal Loans, Business Loans, and Asset Financing designed to support personal stability and commercial progress.",
  },
  {
    title: "Dedicated Support",
    description:
      "Speak directly with a responsive team based in Computer Village, Ikeja, ready to walk you through every requirement.",
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Explore Our Services",
    description:
      "Discover the savings, loan, or asset financing products that match your personal or business needs.",
  },
  {
    step: "02",
    title: "Get in Touch",
    description:
      "Contact our team to understand the requirements, documentation, and available options for your chosen product.",
  },
  {
    step: "03",
    title: "Start Your Financial Journey",
    description:
      "Proceed with the appropriate application and onboarding process with guidance from our team.",
  },
] as const;

export const TARGET_SAVINGS_GOALS = [
  { label: "Business Expansion", progress: 72, tag: "Growth Goal" },
  { label: "New Equipment & Laptops", progress: 58, tag: "Productivity" },
  { label: "Electronics & Inventory", progress: 84, tag: "Commerce" },
  { label: "Education & Personal Projects", progress: 45, tag: "Milestone" },
] as const;

export const ASSET_CATEGORIES = [
  {
    title: "Computers & Laptops",
    description: "Workstations, business laptops, and computing devices for professionals and enterprises.",
  },
  {
    title: "Business Equipment",
    description: "Essential operational hardware and commercial tools that improve daily output.",
  },
  {
    title: "Electronics & Accessories",
    description: "Productive digital devices and electronics supporting modern work and trade.",
  },
  {
    title: "Small Business Tools",
    description: "Practical instruments and equipment that help merchants and artisans scale efficiently.",
  },
  {
    title: "Productive Business Assets",
    description: "Value-generating assets acquired to expand capacity and strengthen service delivery.",
  },
] as const;
