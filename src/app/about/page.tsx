import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  Eye,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/shared/Container";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { CallToAction } from "@/components/home/CallToAction";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about QS PayAsYouGo International Limited — a customer-focused microfinance institution in Computer Village, Ikeja, Lagos committed to accessible financial solutions and financial inclusion.",
  path: "/about",
});

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Integrity & Trust",
    description:
      "We communicate clearly and uphold responsible institutional practices in every customer interaction.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Focus",
    description:
      "We listen to individuals, traders, and business owners to guide them towards practical financial solutions.",
  },
  {
    icon: Compass,
    title: "Accessibility",
    description:
      "We reduce unnecessary friction so everyday savers and growing enterprises can engage with financial services confidently.",
  },
  {
    icon: Users,
    title: "Shared Progress",
    description:
      "We believe disciplined saving and responsible financing strengthen livelihoods and local commerce.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About QS PayAsYouGo"
        title="A Credible Financial Partner Built for Everyday Progress."
        description="QS PayAsYouGo International Limited is a microfinance institution based in Computer Village, Ikeja, Lagos, dedicated to providing structured savings and flexible financing solutions for individuals and businesses."
        breadcrumbLabel="About Us"
      />

      {/* Who We Are */}
      <section className="bg-white py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Who We Are"
                title="Rooted in Computer Village, Ikeja. Focused on Financial Growth."
              />
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[var(--muted-foreground)]">
                <p>
                  Operating from one of West Africa&apos;s most dynamic
                  commercial and technology hubs,{" "}
                  <strong className="font-semibold text-[var(--brand-navy)]">
                    {COMPANY.legalName}
                  </strong>{" "}
                  serves individuals, technology traders, electronics merchants,
                  entrepreneurs, and small business owners across Ikeja and
                  Lagos.
                </p>
                <p>
                  We provide five core financial pillars — Savings Accounts,
                  Thrift Savings, Target Savings, Personal and Business Loans,
                  and Asset Financing — structured within a professional,
                  accountable microfinance environment.
                </p>
                <p>
                  Our goal is straightforward: give every customer clear
                  information, dependable support, and practical tools to save
                  consistently and finance productive ambitions.
                </p>
              </div>

              <div className="mt-7 inline-flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3 text-sm font-medium text-[var(--brand-navy)]">
                <MapPin className="h-4 w-4 text-[var(--brand-blue)]" />
                <span>{COMPANY.location.shortAddress}</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--border)] shadow-[var(--shadow-floating)]">
                <Image
                  src="/images/about-team.jpg"
                  alt="QS PayAsYouGo advisory consultation in a Lagos office environment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-[var(--border)] bg-[var(--surface-subtle)] py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border)] bg-white p-8 sm:p-10 shadow-[var(--shadow-card)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand-blue-soft)] text-[var(--brand-blue)]">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-[var(--brand-navy)]">
                Our Mission
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted-foreground)]">
                To deliver accessible, transparent, and customer-focused
                savings and financing solutions that empower individuals,
                traders, and small businesses in Ikeja and across Lagos to build
                lasting financial stability and grow with confidence.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--brand-navy-muted)] bg-[var(--brand-navy)] p-8 sm:p-10 text-white shadow-[var(--shadow-card)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#7eb0ff]">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-white">Our Vision</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                To be a trusted, well-managed microfinance institution
                recognised for institutional credibility, responsive customer
                care, and practical financial inclusion for entrepreneurs and
                everyday savers.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section className="bg-white py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Core Values"
            title="The Principles That Guide Our Institution."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[var(--brand-blue)] shadow-2xs border border-[var(--border)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[var(--brand-navy)]">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Commitment to Customers & Financial Inclusion */}
      <section className="border-t border-[var(--border)] bg-[var(--surface-subtle)] py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border)] bg-white p-8 shadow-[var(--shadow-card)]">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-emerald)]">
                Customer Promise
              </p>
              <h2 className="mt-2.5 text-2xl font-bold text-[var(--brand-navy)]">
                Our Commitment to Customers
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--muted-foreground)]">
                Every customer deserves respectful, clear, and responsive
                service. Before you open a savings plan or submit a financing
                application, our team explains the structure, requirements, and
                next steps clearly — ensuring you make informed financial
                decisions without ambiguity.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-white p-8 shadow-[var(--shadow-card)]">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-blue)]">
                Community Impact
              </p>
              <h2 className="mt-2.5 text-2xl font-bold text-[var(--brand-navy)]">
                Our Approach to Financial Inclusion
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--muted-foreground)]">
                Many hardworking traders, technicians, and small business owners
                rely on informal channels that lack institutional structure. By
                offering structured Thrift Savings, Target Savings, Business
                Loans, and Asset Financing right inside Ikeja&apos;s commercial
                corridor, we bridge everyday commerce with professional
                microfinance support.
              </p>
            </div>
          </div>

          {/* Governance & Leadership Placeholder Section */}
          <div className="mt-10 rounded-2xl border border-dashed border-[var(--border-strong)] bg-white p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--brand-navy)]">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[var(--brand-navy)]">
                    Company History, Leadership &amp; Regulatory Disclosures
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--muted-foreground)]">
                    [Placeholder] Verified corporate history, management team
                    profiles, and official regulatory registration details for{" "}
                    {COMPANY.legalName} will be published in this section once
                    provided and approved by management.
                  </p>
                </div>
              </div>
              <Button asChild variant="outline" size="sm" className="shrink-0">
                <Link href="/contact">
                  Contact Office
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <CallToAction />
    </>
  );
}
