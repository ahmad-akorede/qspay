import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Headphones,
  Layers,
  ShieldCheck,
  Users,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/products";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";

const FEATURE_ICONS = [Users, Compass, Layers, ShieldCheck, Headphones] as const;

export function WhyChooseUs() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Header Column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Why QS PayAsYouGo"
                title="Why Customers Choose QS PayAsYouGo."
                description="We combine institutional discipline with approachable local support to deliver practical financial solutions you can rely on."
              />

              <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] p-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-blue)]">
                  Rooted in Ikeja
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                  Located in Computer Village, Ikeja, Lagos, our team understands
                  the day-to-day financial realities of technology merchants,
                  traders, professionals, and growing SMEs.
                </p>
                <Button asChild variant="link" className="mt-4">
                  <Link href="/about">
                    Learn more about us
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Right Feature Cards Grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {WHY_CHOOSE_ITEMS.map((item, idx) => {
                const Icon = FEATURE_ICONS[idx];
                const isLastOdd = idx === WHY_CHOOSE_ITEMS.length - 1;
                return (
                  <Reveal
                    key={item.title}
                    delay={idx * 0.05}
                    className={isLastOdd ? "sm:col-span-2" : undefined}
                  >
                    <div className="h-full rounded-2xl border border-[var(--border)] bg-white p-6 sm:p-7 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--brand-blue-border)]">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand-blue-soft)] text-[var(--brand-blue)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-[var(--brand-navy)]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
