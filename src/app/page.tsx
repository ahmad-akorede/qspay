import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { TrustIndicators } from "@/components/home/TrustIndicators";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { PersonalBusinessSection } from "@/components/home/PersonalBusinessSection";
import { TargetSavings } from "@/components/home/TargetSavings";
import { AssetFinancing } from "@/components/home/AssetFinancing";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Testimonials } from "@/components/home/Testimonials";
import { CallToAction } from "@/components/home/CallToAction";

export const metadata: Metadata = buildPageMetadata({
  title: "Microfinance Institution in Ikeja, Lagos",
  description:
    "QS PayAsYouGo International Limited is a customer-focused microfinance institution in Computer Village, Ikeja, Lagos, offering Savings Accounts, Thrift Savings, Target Savings, Personal & Business Loans, and Asset Financing.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustIndicators />
      <ProductShowcase />
      <PersonalBusinessSection />
      <TargetSavings />
      <AssetFinancing />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <CallToAction />
    </>
  );
}
