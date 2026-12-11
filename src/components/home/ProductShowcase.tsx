import { FINANCIAL_PRODUCTS } from "@/data/products";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProductCard } from "@/components/shared/ProductCard";
import { Reveal } from "@/components/shared/Reveal";

export function ProductShowcase() {
  return (
    <section
      id="financial-solutions"
      className="scroll-mt-24 bg-white py-20 lg:py-28"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our Financial Solutions"
            title="Financial Solutions Designed Around You."
            description="Whether you are building your savings, financing an important purchase or growing your business, we have financial solutions to support your journey."
          />

          {/* Visual Category Key */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[var(--muted-foreground)] lg:pb-1">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--brand-emerald)]" />
              Savings Solutions
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--brand-blue)]" />
              Financing Solutions
            </span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FINANCIAL_PRODUCTS.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.05}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
