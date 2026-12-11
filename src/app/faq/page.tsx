import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faqs";
import { buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/shared/Container";
import { PageHero } from "@/components/shared/PageHero";
import { FaqSection } from "@/components/products/FaqSection";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = buildPageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about opening a Savings Account, Thrift Savings, Target Savings, Loans, Asset Financing, and Customer Support at QS PayAsYouGo International Limited.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Help & Support"
        title="Frequently Asked Questions."
        description="Clear, direct answers about our savings solutions, loan enquiries, asset financing, and how to connect with our team in Ikeja, Lagos."
        breadcrumbLabel="FAQs"
      />

      <section className="bg-[var(--surface-subtle)] py-16 lg:py-24">
        <Container size="narrow">
          <FaqSection items={FAQ_ITEMS} showCategoryFilter />

          <div className="mt-14 rounded-2xl border border-[var(--border)] bg-white p-8 text-center shadow-[var(--shadow-card)]">
            <h2 className="text-xl font-bold text-[var(--brand-navy)]">
              Still Have Questions?
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[var(--muted-foreground)]">
              Our team in Computer Village, Ikeja is ready to walk you through
              specific requirements and help you identify the right financial
              product.
            </p>
            <div className="mt-6">
              <Button asChild size="lg" variant="primary">
                <Link href="/contact">
                  Contact Customer Support
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
