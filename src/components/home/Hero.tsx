import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--surface-subtle)] bg-grid-subtle">
      {/* Subtle architectural radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-[var(--brand-blue)]/[0.06] blur-3xl"
      />

      <Container className="relative py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-blue-border)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[var(--brand-navy)] shadow-2xs">
                <MapPin className="h-3.5 w-3.5 text-[var(--brand-blue)]" />
                <span>Microfinance Institution • Computer Village, Ikeja, Lagos</span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[var(--brand-navy)] sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
                Your Financial Growth,{" "}
                <span className="text-[var(--brand-blue)]">Our Commitment.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
                From everyday savings to flexible financing, QS PayAsYouGo
                provides accessible financial solutions designed to help
                individuals and businesses grow with confidence.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Button asChild size="lg" variant="primary">
                  <Link href="/#financial-solutions">
                    Explore Our Services
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/contact">Get in Touch</Link>
                </Button>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--border)] pt-6 text-sm text-[var(--muted-foreground)]">
                <div className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--brand-emerald)]" />
                  <span>Savings, Thrift &amp; Target Plans</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--brand-blue)]" />
                  <span>Personal, Business &amp; Asset Financing</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Photography Column */}
          <div className="lg:col-span-6">
            <div>
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border)] bg-slate-100 shadow-[var(--shadow-floating)]">
                  <Image
                    src="/images/hero-entrepreneur.jpg"
                    alt="Nigerian business owner reviewing financial plans on a laptop in a modern office environment"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[var(--brand-navy)]/35 via-transparent to-transparent"
                  />
                </div>

                {/* Single Restrained Institutional Financial Card */}
                <div className="relative -mt-10 mx-4 rounded-xl border border-[var(--border)] bg-white p-4 shadow-[var(--shadow-floating)] sm:absolute sm:bottom-5 sm:left-5 sm:right-auto sm:mx-0 sm:mt-0 sm:w-[300px] sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--brand-navy)] text-white">
                        <Building2 className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                          QS PayAsYouGo
                        </p>
                        <p className="text-sm font-bold text-[var(--brand-navy)]">
                          Personal &amp; Business Desk
                        </p>
                      </div>
                    </div>
                    <ShieldCheck className="h-5 w-5 text-[var(--brand-emerald)]" />
                  </div>
                  <div className="mt-3.5 grid grid-cols-2 gap-2 border-t border-[var(--border)] pt-3.5 text-xs">
                    <div className="rounded-lg bg-[var(--brand-emerald-soft)] px-2.5 py-2">
                      <p className="font-semibold text-[var(--brand-emerald)]">Savings</p>
                      <p className="mt-0.5 text-[11px] text-[var(--brand-navy)]/80">
                        Account • Thrift • Target
                      </p>
                    </div>
                    <div className="rounded-lg bg-[var(--brand-blue-soft)] px-2.5 py-2">
                      <p className="font-semibold text-[var(--brand-blue)]">Financing</p>
                      <p className="mt-0.5 text-[11px] text-[var(--brand-navy)]/80">
                        Loans • Productive Assets
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
