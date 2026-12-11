import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-blue)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--brand-blue)] text-white shadow-sm hover:bg-[var(--brand-blue-hover)] active:translate-y-px",
        navy:
          "bg-[var(--brand-navy)] text-white shadow-sm hover:bg-[var(--brand-navy-soft)] active:translate-y-px",
        outline:
          "border border-[var(--border-strong)] bg-white text-[var(--brand-navy)] hover:border-[var(--brand-navy)] hover:bg-[var(--surface-subtle)]",
        "outline-light":
          "border border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:border-white/50",
        white:
          "bg-white text-[var(--brand-navy)] shadow-sm hover:bg-[#f1f5f9] active:translate-y-px",
        ghost:
          "text-[var(--brand-navy)] hover:bg-[var(--surface-muted)]",
        link: "text-[var(--brand-blue)] underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        sm: "h-9 px-3.5 text-xs",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-[15px]",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
