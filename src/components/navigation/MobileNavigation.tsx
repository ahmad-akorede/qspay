"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, MapPin, X } from "lucide-react";
import { MAIN_NAVIGATION } from "@/data/navigation";
import { COMPANY } from "@/data/company";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const pathname = usePathname();
  const [expandedGroup, setExpandedGroup] = React.useState<string | null>(
    "Personal Banking"
  );

  React.useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[var(--brand-navy)]/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
          <Link href="/" onClick={onClose} aria-label={COMPANY.legalName}>
            <BrandLogo />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--brand-navy)] hover:bg-[var(--surface-subtle)] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-5" aria-label="Mobile main">
          <ul className="space-y-1.5">
            {MAIN_NAVIGATION.map((item) => {
              if (item.children) {
                const isExpanded = expandedGroup === item.label;
                return (
                  <li
                    key={item.label}
                    className="rounded-xl border border-[var(--border)]/80 bg-[var(--surface-subtle)]/50"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedGroup(isExpanded ? null : item.label)
                      }
                      aria-expanded={isExpanded}
                      className="flex w-full items-center justify-between px-4 py-3.5 text-left text-[15px] font-semibold text-[var(--brand-navy)] cursor-pointer"
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 text-[var(--muted-foreground)] transition-transform duration-200",
                          isExpanded && "rotate-180 text-[var(--brand-blue)]"
                        )}
                      />
                    </button>
                    {isExpanded && (
                      <ul className="space-y-1 border-t border-[var(--border)]/70 px-3 py-2.5">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link
                              href={child.href}
                              onClick={onClose}
                              className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-white"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-sm font-semibold text-[var(--brand-navy)]">
                                  {child.label}
                                </span>
                                {child.badge && (
                                  <span className="rounded-full bg-[var(--brand-blue-soft)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--brand-blue)]">
                                    {child.badge}
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 text-xs leading-relaxed text-[var(--muted-foreground)]">
                                {child.description}
                              </p>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              }

              const isActive = pathname === item.href;
              return (
                <li key={item.label}>
                  <Link
                    href={item.href ?? "/"}
                    onClick={onClose}
                    className={cn(
                      "block rounded-xl px-4 py-3.5 text-[15px] font-semibold transition-colors",
                      isActive
                        ? "bg-[var(--brand-blue-soft)] text-[var(--brand-blue)]"
                        : "text-[var(--brand-navy)] hover:bg-[var(--surface-subtle)]"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-[var(--border)] bg-[var(--surface-subtle)] p-5">
          <div className="grid grid-cols-1 gap-2.5">
            <Button asChild size="lg" className="w-full">
              <Link href="/contact" onClick={onClose}>
                Get Started
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full">
              <Link href="/faq" onClick={onClose}>
                View FAQs
              </Link>
            </Button>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--brand-blue)]" />
            <span>{COMPANY.location.shortAddress}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
