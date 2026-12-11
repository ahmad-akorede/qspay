"use client";

import * as React from "react";
import type { FaqItem } from "@/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

interface FaqSectionProps {
  items: FaqItem[];
  showCategoryFilter?: boolean;
}

const CATEGORIES = [
  "All",
  "Savings",
  "Loans",
  "Asset Financing",
  "General & Support",
] as const;

export function FaqSection({
  items,
  showCategoryFilter = true,
}: FaqSectionProps) {
  const [activeCategory, setActiveCategory] =
    React.useState<(typeof CATEGORIES)[number]>("All");

  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div>
      {showCategoryFilter && (
        <div
          role="tablist"
          aria-label="Filter FAQs by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
                  isActive
                    ? "bg-[var(--brand-navy)] text-white"
                    : "border border-[var(--border)] bg-white text-[var(--muted-foreground)] hover:border-[var(--brand-navy)] hover:text-[var(--brand-navy)]"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <Accordion
        type="single"
        collapsible
        defaultValue={filteredItems[0]?.id}
        className="space-y-3.5"
      >
        {filteredItems.map((item) => (
          <AccordionItem key={item.id} value={item.id}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent>{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
