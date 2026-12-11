import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--brand-blue-soft)] text-[var(--brand-blue)] border border-[var(--brand-blue-border)]",
        savings:
          "bg-[var(--brand-emerald-soft)] text-[var(--brand-emerald)] border border-[var(--brand-emerald-border)]",
        financing:
          "bg-[var(--brand-blue-soft)] text-[var(--brand-blue)] border border-[var(--brand-blue-border)]",
        gold:
          "bg-[var(--brand-gold-soft)] text-[#9a6a12] border border-[#eed49f]",
        navy:
          "bg-white/10 text-white border border-white/15",
        neutral:
          "bg-[var(--surface-muted)] text-[var(--brand-navy)] border border-[var(--border)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
