import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em]",
            theme === "dark" ? "text-[#7fb0ff]" : "text-[var(--brand-blue)]"
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              theme === "dark" ? "bg-[var(--brand-gold)]" : "bg-[var(--brand-gold)]"
            )}
          />
          {eyebrow}
        </div>
      )}
      <h2
        className={cn(
          "text-3xl font-bold tracking-tight sm:text-4xl lg:text-[40px] lg:leading-[1.14]",
          theme === "dark" ? "text-white" : "text-[var(--brand-navy)]"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            theme === "dark" ? "text-slate-300" : "text-[var(--muted-foreground)]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
