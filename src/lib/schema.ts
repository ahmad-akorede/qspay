import { COMPANY } from "@/data/company";

/**
 * LocalBusiness / FinancialService JSON-LD structured data using only verified business information.
 */
export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: COMPANY.legalName,
    alternateName: COMPANY.shortName,
    description: COMPANY.description,
    url: COMPANY.website.canonicalBase,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.location.streetAddress,
      addressLocality: COMPANY.location.city,
      addressRegion: COMPANY.location.state,
      addressCountry: "NG",
    },
    areaServed: {
      "@type": "City",
      name: "Lagos",
    },
    serviceType: [
      "Savings Accounts",
      "Thrift Savings",
      "Target Savings",
      "Personal Loans",
      "Business Loans",
      "Asset Financing",
    ],
  };
}
