import Link from "next/link";
import { ArrowRight, CheckCircle2, Target } from "lucide-react";
import { TARGET_SAVINGS_GOALS } from "@/data/products";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";

const SAVINGS_USE_CASES = [
  "Business expansion",
  "New equipment",
  "Electronics purchases",
  "Education",
  "Personal projects",
  "Other important financial goals",
];

export function TargetSavings() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeading
                eyebrow="Target Savings"
                title="Every Big Goal Starts With a Small Step."
                description="Build momentum towards the milestones that matter most. Our Target Savings plan helps you set aside funds consistently with clear structure and accountability."
              />

              <ul className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {SAVINGS_USE_CASES.map((goal) => (
                  <li
                    key={goal}
                    className="flex items-center gap-2.5 text-[15px] font-medium text-[var(--brand-navy)]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--brand-emerald)]" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button asChild size="lg" variant="primary">
                  <Link href="/savings#target-savings">
                    Explore Target Savings
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/contact?service=Target+Savings">Speak With Our Team</Link>
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Right Illustrative Goal Progress Visual */}
          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] p-6 sm:p-8 shadow-[var(--shadow-card)]">
                <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand-emerald)] text-white">
                      <Target className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                        Structured Goal Planner
                      </p>
                      <h3 className="text-lg font-bold text-[var(--brand-navy)]">
                        Active Savings Milestones
                      </h3>
                    </div>
                  </div>
                  <span className="rounded-full bg-[var(--brand-emerald-soft)] px-3 py-1 text-xs font-semibold text-[var(--brand-emerald)]">
                    Illustrative View
                  </span>
                </div>

                <div className="mt-6 space-y-4">
                  {TARGET_SAVINGS_GOALS.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-[var(--border)] bg-white p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-bold text-[var(--brand-navy)]">
                            {item.label}
                          </p>
                          <p className="text-xs text-[var(--muted-foreground)]">
                            {item.tag}
                          </p>
                        </div>
                        <span className="text-xs font-bold text-[var(--brand-emerald)]">
                          {item.progress}% milestone
                        </span>
                      </div>
                      <div
                        className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]"
                        role="progressbar"
                        aria-valuenow={item.progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${item.label} illustrative progress`}
                      >
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[var(--brand-emerald)] to-[#16a885]"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-xs leading-relaxed text-[var(--muted-foreground)]">
                  Progress indicators above are illustrative examples of how
                  customers organise personal and business savings goals. Speak
                  with our team to confirm current plan terms.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
