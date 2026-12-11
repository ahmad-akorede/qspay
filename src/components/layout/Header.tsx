"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import { MAIN_NAVIGATION } from "@/data/navigation";
import { COMPANY } from "@/data/company";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import { MobileNavigation } from "@/components/navigation/MobileNavigation";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null);
  const [scrolled, setScrolled] = React.useState(false);
  const closeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseEnter = (label: string) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-200",
          scrolled
            ? "border-b border-[var(--border)] bg-white/95 shadow-xs backdrop-blur-md"
            : "border-b border-[var(--border)]/70 bg-white"
        )}
      >
        <Container>
          <div className="flex h-[76px] items-center justify-between gap-6">
            {/* Brand Logo */}
            <Link
              href="/"
              className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-blue)] focus-visible:ring-offset-2 rounded-lg"
              aria-label={`${COMPANY.legalName} — Home`}
            >
              <BrandLogo />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex lg:items-center lg:gap-1" aria-label="Primary">
              {MAIN_NAVIGATION.map((item) => {
                if (item.children) {
                  const isOpen = openDropdown === item.label;
                  const isGroupActive =
                    (item.label === "Personal Banking" &&
                      (pathname.startsWith("/savings") || pathname.startsWith("/loans"))) ||
                    (item.label === "Business Banking" &&
                      (pathname.startsWith("/asset-financing") || pathname.startsWith("/loans")));

                  return (
                    <div
                      key={item.label}
                      className="relative"
                      onMouseEnter={() => handleMouseEnter(item.label)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors cursor-pointer",
                          isOpen || isGroupActive
                            ? "bg-[var(--brand-blue-soft)] text-[var(--brand-blue)]"
                            : "text-[var(--brand-navy)] hover:bg-[var(--surface-subtle)] hover:text-[var(--brand-blue)]"
                        )}
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform duration-200",
                            isOpen && "rotate-180"
                          )}
                        />
                      </button>

                      {/* Dropdown Panel */}
                      {isOpen && (
                        <div className="absolute left-0 top-full pt-2.5 w-[340px]">
                          <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-white p-2 shadow-[var(--shadow-floating)]">
                            <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                              {item.label}
                            </div>
                            <ul className="space-y-0.5">
                              {item.children.map((child) => (
                                <li key={child.label}>
                                  <Link
                                    href={child.href}
                                    onClick={() => setOpenDropdown(null)}
                                    className="group flex items-start justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[var(--surface-subtle)]"
                                  >
                                    <div>
                                      <div className="flex items-center gap-2">
                                        <span className="text-sm font-semibold text-[var(--brand-navy)] group-hover:text-[var(--brand-blue)]">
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
                                    </div>
                                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-[var(--brand-blue)]" />
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href ?? "/"}
                    className={cn(
                      "rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors",
                      isActive
                        ? "bg-[var(--brand-blue-soft)] text-[var(--brand-blue)]"
                        : "text-[var(--brand-navy)] hover:bg-[var(--surface-subtle)] hover:text-[var(--brand-blue)]"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex lg:items-center lg:gap-3">
              <Button asChild variant="outline" size="md">
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button asChild variant="primary" size="md">
                <Link href="/contact?intent=get-started">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--brand-navy)] transition-colors hover:bg-[var(--surface-subtle)] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </Container>
      </header>

      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
