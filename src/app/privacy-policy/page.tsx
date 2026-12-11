import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/shared/Container";
import { PageHero } from "@/components/shared/PageHero";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy placeholder and data handling overview for ${COMPANY.legalName}.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal & Compliance"
        title="Privacy Policy"
        description={`Information on how ${COMPANY.legalName} handles customer enquiries and personal data.`}
        breadcrumbLabel="Privacy Policy"
      />

      <section className="bg-white py-16 lg:py-24">
        <Container size="narrow">
          <div className="rounded-2xl border border-[#eed49f] bg-[var(--brand-gold-soft)] p-5 text-sm text-[#7c530d]">
            <strong>Document Placeholder Notice:</strong> This Privacy Policy
            template is provided as a structural placeholder. Official legal
            wording aligned with the Nigeria Data Protection Act (NDPA) and
            management guidelines should be inserted before production launch.
          </div>

          <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-[var(--muted-foreground)]">
            <div>
              <h2 className="text-xl font-bold text-[var(--brand-navy)]">
                1. Introduction
              </h2>
              <p className="mt-2.5">
                {COMPANY.legalName} (&ldquo;QS PayAsYouGo&rdquo;) is committed
                to respecting customer privacy and handling personal information
                responsibly in accordance with applicable Nigerian data
                protection laws.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[var(--brand-navy)]">
                2. Information Collected
              </h2>
              <p className="mt-2.5">
                When you submit an enquiry or engage with our services, we may
                request contact details such as your full name, email address,
                phone number, and service of interest so our team can respond
                appropriately.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[var(--brand-navy)]">
                3. Contact for Privacy Enquiries
              </h2>
              <p className="mt-2.5">
                For questions regarding data protection or privacy practices,
                please reach out to {COMPANY.legalName} at{" "}
                {COMPANY.location.shortAddress} or via our official contact
                email once published ({COMPANY.contact.email}).
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
