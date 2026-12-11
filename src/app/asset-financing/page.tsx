import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Cpu,
  Laptop,
  Monitor,
  Wrench,
} from "lucide-react";
import { ASSET_CATEGORIES, HOW_IT_WORKS_STEPS } from "@/data/products";
import { buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/shared/Container";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { CallToAction } from "@/components/home/CallToAction";

export const metadata: Metadata = buildPageMetadata({
  title: "Asset Financing in Ikeja, Lagos",
  description:
    "Explore Asset Financing from QS PayAsYouGo International Limited in Computer Village, Ikeja, Lagos for computers, laptops, electronics, and productive business equipment.",
  path: "/asset-financing",
  keywords: ["Asset Financing in Lagos", "Equipment Financing Ikeja", "Computer Village Asset Financing"],
});

const ASSET_ICONS = [Laptop, Monitor, Cpu, Wrench, Briefcase] as const;

const SUITABLE_PROFILES = [
  "Technology professionals and remote workers upgrading laptops or workstations",
  "Electronics merchants and Computer Village traders expanding business tools",
  "Small and medium-sized enterprises acquiring essential office and commercial hardware",
  "Entrepreneurs, creatives, and artisans investing in productive operational equipment",
];

export default function AssetFinancingPage() {
  return (
    <>
      <PageHero
        eyebrow="Asset Financing"
        title="Get the Assets You Need. Move Your Ambitions Forward."
        description="Based in Computer Village, Ikeja, QS PayAsYouGo helps individuals, professionals, and small businesses explore structured financing options for productive computers, electronics, and business equipment."
        breadcrumbLabel="Asset Financing"
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" variant="white">
            <Link href="/contact?service=Asset+Financing">
              Make an Asset Financing Enquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline-light">
            <Link href="#asset-categories">Explore Asset Categories</Link>
          </Button>
        </div>
      </PageHero>

      {/* What Asset Financing Means & Who It Is For */}
      <section className="bg-white py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Overview"
                title="What Asset Financing Means for Your Work and Business."
              />
              <p className="mt-5 text-[15px] leading-relaxed text-[var(--muted-foreground)]">
                Asset financing is a structured way to acquire productive tools
                and equipment — such as laptops, office hardware, and commercial
                devices — so you can put essential assets to work immediately
                rather than delaying growth.
              </p>

              <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.12em] text-[var(--brand-navy)]">
                Who It Is Suitable For
              </h3>
              <ul className="mt-4 space-y-3">
                {SUITABLE_PROFILES.map((profile) => (
                  <li
                    key={profile}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--muted-foreground)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-blue)]" />
                    <span>{profile}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border)] shadow-[var(--shadow-card)] sm:col-span-2">
                  <Image
                    src="/images/asset-financing.jpg"
                    alt="Modern laptops, tablet, monitor, and digital work tools for business asset financing"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border)] shadow-[var(--shadow-card)]">
                  <Image
                    src="/images/business-entrepreneur.jpg"
                    alt="Nigerian tech entrepreneur working on a laptop"
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--brand-navy)] p-6 text-white">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7eb0ff]">
                    Ikeja Tech Ecosystem
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Speak directly with our Ikeja team to confirm eligible asset
                    types, vendor verification, and current onboarding
                    requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Types of Assets */}
      <section
        id="asset-categories"
        className="scroll-mt-24 border-y border-[var(--border)] bg-[var(--surface-subtle)] py-20 lg:py-24"
      >
        <Container>
          <SectionHeading
            eyebrow="Eligible Categories"
            title="Types of Productive Assets You May Enquire About."
            description="Our focus is on practical equipment and devices that strengthen productivity and commercial output."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ASSET_CATEGORIES.map((category, idx) => {
              const Icon = ASSET_ICONS[idx];
              return (
                <div
                  key={category.title}
                  className="rounded-2xl border border-[var(--border)] bg-white p-7 shadow-[var(--shadow-card)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand-blue-soft)] text-[var(--brand-blue)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[var(--brand-navy)]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {category.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* How to Make an Enquiry & Process */}
      <section className="bg-white py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Enquiry & Application Process"
            title="How to Start Your Asset Financing Enquiry."
            description="Financing terms, documentation requirements, and eligibility checks are shared transparently by our team before any commitment."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] p-7"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand-navy)] text-sm font-extrabold text-white">
                  {item.step}
                </span>
                <h3 className="mt-5 text-lg font-bold text-[var(--brand-navy)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button asChild size="lg" variant="primary">
              <Link href="/contact?service=Asset+Financing">
                Start an Asset Financing Enquiry
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Container>
      </section>

      <CallToAction />
    </>
  );
}
