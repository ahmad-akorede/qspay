import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/data/products";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";

export function HowItWorks() {
  return (
    <section className="border-y border-[var(--border)] bg-[var(--surface-subtle)] py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="How It Works"
          title="Three Clear Steps to Get Started."
          description="We keep our onboarding straightforward and transparent from your first enquiry to starting your financial plan."
          align="center"
        />

        <div className="relative mt-14">
          {/* Desktop horizontal connecting rule */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[16%] right-[16%] h-px bg-[var(--border-strong)]"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.08}>
                <div className="relative flex h-full flex-col rounded-2xl border border-[var(--border)] bg-white p-7 shadow-[var(--shadow-card)]">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand-navy)] font-[family-name:var(--font-plus-jakarta-sans)] text-base font-extrabold text-white">
                      {item.step}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                      Step {idx + 1} of 3
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[var(--brand-navy)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--muted-foreground)]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg" variant="primary">
            <Link href="/contact">
              Start an Enquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
