import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, CheckCircle2, Wallet } from "lucide-react";
import { FINANCIAL_PRODUCTS, HOW_IT_WORKS_STEPS } from "@/data/products";
import { FAQ_ITEMS } from "@/data/faqs";
import { buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/shared/Container";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FaqSection } from "@/components/products/FaqSection";
import { CallToAction } from "@/components/home/CallToAction";

export const metadata: Metadata = buildPageMetadata({
  title: "Personal & Business Loans",
  description:
    "Explore Personal Loans and Business Loans from QS PayAsYouGo International Limited in Computer Village, Ikeja, Lagos.",
  path: "/loans",
  keywords: ["Microfinance Loans in Lagos", "Business Loans in Ikeja"],
});

const LOAN_USE_CASES: Record<string, string[]> = {
  "personal-loans": [
    "Planned personal and household obligations",
    "Education and skills development expenses",
    "Important life milestones requiring structured support",
    "Bridging short-term personal cash-flow gaps responsibly",
  ],
  "business-loans": [
    "Restocking inventory ahead of peak commercial demand",
    "Strengthening everyday working capital for SMEs",
    "Fulfilling verified client or wholesale supply orders",
    "Supporting store upgrades and business expansion",
  ],
};

export default function LoansPage() {
  const loanProducts = FINANCIAL_PRODUCTS.filter(
    (p) => p.id === "personal-loans" || p.id === "business-loans"
  );
  const loanFaqs = FAQ_ITEMS.filter(
    (item) => item.category === "Loans" || item.category === "General & Support"
  );

  return (
    <>
      <PageHero
        eyebrow="Personal & Business Loans"
        title="Practical Financing to Support Personal Needs and Business Growth."
        description="Whether you are managing an important personal objective or strengthening working capital for your enterprise in Lagos, our team walks you through clear financing options and transparent onboarding."
        breadcrumbLabel="Loans"
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" variant="white">
            <Link href="/contact?service=Business+Loans">
              Enquire About Loans
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline-light">
            <Link href="#application-process">How to Apply</Link>
          </Button>
        </div>
      </PageHero>

      {/* Personal & Business Loan Cards */}
      <section className="bg-white py-16 lg:py-24">
        <Container>
          <div className="space-y-12">
            {loanProducts.map((product) => {
              const isBusiness = product.id === "business-loans";
              const Icon = isBusiness ? Briefcase : Wallet;
              const useCases = LOAN_USE_CASES[product.id] ?? [];

              return (
                <article
                  key={product.id}
                  id={product.id}
                  className="scroll-mt-28 overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-[var(--shadow-card)]"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="flex flex-col justify-between bg-[var(--surface-subtle)] p-7 sm:p-10 lg:col-span-5 lg:border-r lg:border-[var(--border)]">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand-blue)] text-white">
                            <Icon className="h-6 w-6" />
                          </div>
                          <Badge variant="financing">
                            {isBusiness ? "Business Financing" : "Personal Financing"}
                          </Badge>
                        </div>

                        <h2 className="mt-6 text-2xl font-bold text-[var(--brand-navy)] sm:text-3xl">
                          {product.title}
                        </h2>
                        <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted-foreground)]">
                          {product.fullDescription}
                        </p>
                      </div>

                      <div className="mt-8">
                        <Button asChild size="lg" variant="primary" className="w-full sm:w-auto">
                          <Link
                            href={`/contact?service=${encodeURIComponent(product.title)}`}
                          >
                            Enquire About {product.title}
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>

                    <div className="p-7 sm:p-10 lg:col-span-7">
                      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-blue)]">
                            Potential Use Cases
                          </h3>
                          <ul className="mt-4 space-y-3">
                            {useCases.map((useCase) => (
                              <li
                                key={useCase}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--brand-navy)]"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-blue)]" />
                                <span>{useCase}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-navy)]">
                            Intended Customer Categories
                          </h3>
                          <ul className="mt-4 space-y-3">
                            {product.suitableFor.map((profile) => (
                              <li
                                key={profile}
                                className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3 text-sm text-[var(--muted-foreground)]"
                              >
                                {profile}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <p className="mt-7 border-t border-[var(--border)] pt-5 text-xs leading-relaxed text-[var(--muted-foreground)]">
                        All financing facilities are subject to eligibility
                        assessment, documentation verification, and applicable
                        terms shared clearly prior to commitment.
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Application Process */}
      <section
        id="application-process"
        className="scroll-mt-24 border-y border-[var(--border)] bg-[var(--surface-subtle)] py-20 lg:py-24"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Application Process"
                title="A Clear, Consultative Financing Journey."
                description="Our team reviews your goals and explains the exact requirements before you proceed."
              />

              <div className="mt-8 space-y-4">
                {HOW_IT_WORKS_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-4 rounded-xl border border-[var(--border)] bg-white p-5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-navy)] text-sm font-extrabold text-white">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[var(--brand-navy)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--muted-foreground)]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border)] shadow-[var(--shadow-floating)]">
                <Image
                  src="/images/loans-advisory.jpg"
                  alt="Business financing consultation in a Lagos office"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Loan FAQs */}
      <section className="bg-white py-20 lg:py-24">
        <Container size="narrow">
          <SectionHeading
            eyebrow="Common Questions"
            title="Loans Frequently Asked Questions"
            align="center"
          />
          <div className="mt-10">
            <FaqSection items={loanFaqs} showCategoryFilter={false} />
          </div>
        </Container>
      </section>

      <CallToAction />
    </>
  );
}
