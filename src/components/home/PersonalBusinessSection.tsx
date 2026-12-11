import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";

const PERSONAL_ITEMS = [
  "Personal Savings",
  "Target Savings",
  "Thrift Savings",
  "Personal Loans",
];

const BUSINESS_ITEMS = [
  "Business Savings",
  "Business Loans",
  "Asset Financing",
];

export function PersonalBusinessSection() {
  return (
    <section className="border-y border-[var(--border)] bg-[var(--surface-subtle)] py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Tailored Banking"
          title="Built for Individuals and Growing Businesses."
          description="Clear, structured financial pathways — whether you are managing personal milestones or expanding commercial operations in Ikeja and across Lagos."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Personal Financial Solutions */}
          <Reveal>
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-[var(--shadow-card)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <Image
                  src="/images/personal-banking.jpg"
                  alt="Nigerian customer smiling while managing personal financial plans on her smartphone"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
                <div className="absolute left-5 top-5">
                  <span className="inline-flex items-center rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold text-[var(--brand-emerald)] shadow-xs">
                    Personal Banking
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                <div>
                  <h3 className="text-2xl font-bold text-[var(--brand-navy)] sm:text-[26px]">
                    Personal Financial Solutions
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted-foreground)]">
                    Take control of your financial future with savings and
                    financing solutions designed around your everyday needs.
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {PERSONAL_ITEMS.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm font-medium text-[var(--brand-navy)]"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--brand-emerald-soft)] text-[var(--brand-emerald)]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-[var(--border)]">
                  <Button asChild variant="navy" size="lg" className="w-full sm:w-auto">
                    <Link href="/savings">
                      Explore Personal Banking
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Business Financial Solutions */}
          <Reveal delay={0.08}>
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--brand-navy-muted)] bg-[var(--brand-navy)] text-white shadow-[var(--shadow-card)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--brand-navy-soft)]">
                <Image
                  src="/images/business-banking.jpg"
                  alt="Nigerian entrepreneurs collaborating over a laptop in a modern Lagos office"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
                <div className="absolute left-5 top-5">
                  <span className="inline-flex items-center rounded-full bg-[var(--brand-navy)]/90 px-3.5 py-1 text-xs font-bold text-[#7eb0ff] ring-1 ring-white/20 backdrop-blur-xs">
                    Business Banking
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                <div>
                  <h3 className="text-2xl font-bold text-white sm:text-[26px]">
                    Business Financial Solutions
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                    Supporting entrepreneurs and business owners with practical
                    financial solutions to help them manage, expand and grow.
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {BUSINESS_ITEMS.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm font-medium text-white"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/15 text-[#7eb0ff]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <Button asChild variant="white" size="lg" className="w-full sm:w-auto">
                    <Link href="/loans">
                      Explore Business Banking
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
