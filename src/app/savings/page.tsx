import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, PiggyBank, Repeat, Target } from "lucide-react";
import { FINANCIAL_PRODUCTS } from "@/data/products";
import { buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/shared/Container";
import { PageHero } from "@/components/shared/PageHero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CallToAction } from "@/components/home/CallToAction";

export const metadata: Metadata = buildPageMetadata({
  title: "Savings Accounts, Thrift & Target Savings",
  description:
    "Explore Savings Accounts, Thrift Savings, Target Savings, and Business Savings from QS PayAsYouGo International Limited in Ikeja, Lagos.",
  path: "/savings",
  keywords: ["Savings Account in Ikeja", "Target Savings in Lagos", "Thrift Savings Ikeja"],
});

const SAVINGS_ICONS = {
  "savings-account": PiggyBank,
  "thrift-savings": Repeat,
  "target-savings": Target,
} as const;

export default function SavingsPage() {
  const savingsProducts = FINANCIAL_PRODUCTS.filter(
    (p) => p.category === "savings"
  );

  return (
    <>
      <PageHero
        eyebrow="Savings Solutions"
        title="Build a Disciplined Savings Habit With Confidence."
        description="Whether you are setting aside everyday reserves, making periodic thrift contributions, or saving towards a dedicated personal or business milestone, QS PayAsYouGo offers structured savings solutions."
        breadcrumbLabel="Savings"
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" variant="white">
            <Link href="/contact?service=Savings+Account">
              Enquire About Savings
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline-light">
            <Link href="#target-savings">Explore Target Savings</Link>
          </Button>
        </div>
      </PageHero>

      {/* Savings Products Detailed Sections */}
      <section className="bg-white py-16 lg:py-24">
        <Container>
          <div className="space-y-12">
            {savingsProducts.map((product, index) => {
              const Icon =
                SAVINGS_ICONS[product.id as keyof typeof SAVINGS_ICONS] ??
                PiggyBank;

              return (
                <article
                  key={product.id}
                  id={product.id}
                  className="scroll-mt-28 overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-[var(--shadow-card)]"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Left Summary */}
                    <div className="flex flex-col justify-between bg-[var(--surface-subtle)] p-7 sm:p-10 lg:col-span-5 lg:border-r lg:border-[var(--border)]">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand-emerald)] text-white">
                            <Icon className="h-6 w-6" />
                          </div>
                          <Badge variant="savings">0{index + 1} • Savings</Badge>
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

                    {/* Right Benefits & Customer Profiles */}
                    <div className="p-7 sm:p-10 lg:col-span-7">
                      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-emerald)]">
                            Key Benefits
                          </h3>
                          <ul className="mt-4 space-y-3">
                            {product.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--brand-navy)]"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-emerald)]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-blue)]">
                            Suitable For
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
                        Account operating terms, contribution schedules, and
                        onboarding documentation are confirmed directly by our
                        team during consultation.
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Business Savings Section */}
            <article
              id="business-savings"
              className="scroll-mt-28 overflow-hidden rounded-2xl border border-[var(--brand-navy-muted)] bg-[var(--brand-navy)] text-white shadow-[var(--shadow-card)]"
            >
              <div className="grid grid-cols-1 items-center lg:grid-cols-12">
                <div className="p-7 sm:p-10 lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#7eb0ff]">
                    <Building2 className="h-3.5 w-3.5" />
                    Business Savings
                  </div>
                  <h2 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
                    Dedicated Savings Discipline for Traders &amp; SMEs.
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                    Separate daily shop turnover from your long-term business
                    reserves. Our savings and thrift structures help Computer
                    Village merchants and Lagos entrepreneurs prepare for bulk
                    restocking, rent renewals, and expansion opportunities.
                  </p>
                  <div className="mt-7">
                    <Button asChild size="lg" variant="white">
                      <Link href="/contact?service=Business+Savings">
                        Speak With Business Banking
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
                <div className="relative aspect-[16/10] w-full lg:col-span-5 lg:aspect-auto lg:h-full">
                  <Image
                    src="/images/savings-lifestyle.jpg"
                    alt="Nigerian business owners planning their savings milestones"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </article>
          </div>
        </Container>
      </section>

      <CallToAction />
    </>
  );
}
