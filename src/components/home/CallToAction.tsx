import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";

export function CallToAction() {
  return (
    <section className="bg-white pb-20 pt-4 lg:pb-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-[var(--brand-navy)] bg-grid-dark px-6 py-14 text-center sm:px-12 sm:py-18 lg:px-20 lg:py-20">
          {/* Subtle accent line at top */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[var(--brand-blue)] via-[#5e96ff] to-[var(--brand-gold)]"
          />

          <div className="relative mx-auto max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7eb0ff]">
              QS PayAsYouGo International Limited
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.14]">
              Ready to Take the Next Step Towards Your Financial Goals?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Let&apos;s help you find the right financial solution for your
              needs.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row">
              <Button asChild size="lg" variant="white">
                <Link href="/contact">
                  Get in Touch
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline-light">
                <Link href="/#financial-solutions">Explore Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
