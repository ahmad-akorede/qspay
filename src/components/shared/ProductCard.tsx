import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { FinancialProduct } from "@/types";
import { Badge } from "@/components/ui/badge";
import { ProductIcon } from "@/components/shared/ProductIcon";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: FinancialProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const isSavings = product.category === "savings";

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-white p-7 transition-all duration-300",
        "border-[var(--border)] shadow-[var(--shadow-card)] hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]",
        isSavings
          ? "hover:border-[var(--brand-emerald-border)]"
          : "hover:border-[var(--brand-blue-border)]"
      )}
    >
      {/* Subtle category accent stripe */}
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-1 transition-opacity duration-300",
          isSavings ? "bg-[var(--brand-emerald)]" : "bg-[var(--brand-blue)]"
        )}
      />

      <div>
        <div className="flex items-start justify-between gap-4">
          <div
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300",
              isSavings
                ? "bg-[var(--brand-emerald-soft)] text-[var(--brand-emerald)] group-hover:bg-[var(--brand-emerald)] group-hover:text-white"
                : "bg-[var(--brand-blue-soft)] text-[var(--brand-blue)] group-hover:bg-[var(--brand-blue)] group-hover:text-white"
            )}
          >
            <ProductIcon name={product.icon} className="h-6 w-6" />
          </div>
          <Badge variant={isSavings ? "savings" : "financing"}>
            {isSavings ? "Savings" : "Financing"}
          </Badge>
        </div>

        <h3 className="mt-6 text-xl font-bold text-[var(--brand-navy)]">
          {product.title}
        </h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--muted-foreground)]">
          {product.shortDescription}
        </p>
      </div>

      <div className="mt-6 pt-5 border-t border-[var(--border)]/70">
        <Link
          href={product.href}
          className={cn(
            "inline-flex items-center gap-2 text-sm font-semibold transition-colors",
            isSavings
              ? "text-[var(--brand-emerald)] hover:text-[#09644e]"
              : "text-[var(--brand-blue)] hover:text-[var(--brand-blue-hover)]"
          )}
        >
          Learn More
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
