import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { SITE_KEYWORDS } from "@/lib/constants";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageMetadataInput): Metadata {
  const canonicalUrl = `${COMPANY.website.canonicalBase}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    keywords: [...SITE_KEYWORDS, ...keywords],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | ${COMPANY.legalName}`,
      description,
      url: canonicalUrl,
      siteName: COMPANY.legalName,
      locale: "en_NG",
      type: "website",
      images: [
        {
          url: "/images/hero-entrepreneur.jpg",
          width: 1400,
          height: 933,
          alt: `${COMPANY.legalName} — Microfinance Institution in Ikeja, Lagos`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${COMPANY.shortName}`,
      description,
      images: ["/images/hero-entrepreneur.jpg"],
    },
  };
}
