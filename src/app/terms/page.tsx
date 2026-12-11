import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/shared/Container";
import { PageHero } from "@/components/shared/PageHero";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms and Conditions",
  description: `Website Terms and Conditions placeholder for ${COMPANY.legalName}.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal & Compliance"
        title="Terms and Conditions"
        description={`General terms governing the use of the ${COMPANY.legalName} corporate website.`}
        breadcrumbLabel="Terms and Conditions"
      />

      <section className="bg-white py-16 lg:py-24">
        <Container size="narrow">
          <div className="rounded-2xl border border-[#eed49f] bg-[var(--brand-gold-soft)] p-5 text-sm text-[#7c530d]">
            <strong>Document Placeholder Notice:</strong> These Terms and
            Conditions are provided as a structural placeholder and should be
            reviewed and finalized by legal counsel for {COMPANY.legalName}{" "}
            prior to public release.
          </div>

          <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-[var(--muted-foreground)]">
            <div>
              <h2 className="text-xl font-bold text-[var(--brand-navy)]">
                1. Informational Purpose
              </h2>
              <p className="mt-2.5">
                Content published on this website provides general information
                about the savings, loan, and asset financing services offered by{" "}
                {COMPANY.legalName}. Nothing on this site constitutes a binding
                credit offer or guaranteed approval.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[var(--brand-navy)]">
                2. Product Eligibility &amp; Agreements
              </h2>
              <p className="mt-2.5">
                All savings accounts, thrift plans, loans, and asset financing
                arrangements are governed by formal onboarding agreements,
                eligibility assessments, and applicable terms communicated
                directly by our team.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[var(--brand-navy)]">
                3. Regulatory &amp; Corporate Disclosures
              </h2>
              <p className="mt-2.5">{COMPANY.regulatoryNote}</p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
