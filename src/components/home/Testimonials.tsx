"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Info, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    slidesToScroll: 1,
  });

  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [snapCount, setSnapCount] = React.useState(TESTIMONIALS.length);

  React.useEffect(() => {
    if (!emblaApi) return;
    const syncState = () => {
      setSnapCount(emblaApi.scrollSnapList().length);
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    emblaApi.on("init", syncState);
    emblaApi.on("select", syncState);
    emblaApi.on("reInit", syncState);
    return () => {
      emblaApi.off("init", syncState);
      emblaApi.off("select", syncState);
      emblaApi.off("reInit", syncState);
    };
  }, [emblaApi]);

  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Customer Perspectives"
            title="Designed Around Real Customer Experiences."
            description="Built for traders, professionals, and small business owners seeking reliable microfinance services in Ikeja and across Lagos."
          />

          {/* Slider Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-white text-[var(--brand-navy)] transition-colors hover:border-[var(--brand-navy)] hover:bg-[var(--surface-subtle)] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-white text-[var(--brand-navy)] transition-colors hover:border-[var(--brand-navy)] hover:bg-[var(--surface-subtle)] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Transparent Placeholder Banner */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#eed49f] bg-[var(--brand-gold-soft)] px-4 py-3 text-xs leading-relaxed text-[#7c530d]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-gold)]" />
          <p>
            <span className="font-bold">Demonstration Content Notice:</span> The
            sample testimonials below are clearly marked placeholders to
            illustrate layout presentation and will be replaced with verified
            customer reviews supplied by QS PayAsYouGo International Limited.
          </p>
        </div>

        {/* Embla Carousel Viewport */}
        <div className="mt-8 overflow-hidden" ref={emblaRef}>
          <div className="-ml-6 flex">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="min-w-0 flex-[0_0_100%] pl-6 md:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
              >
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <Quote className="h-7 w-7 text-[var(--brand-blue)]/30" />
                      {item.isPlaceholder && (
                        <span className="rounded-full border border-[var(--border-strong)] bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                          Sample Placeholder
                        </span>
                      )}
                    </div>
                    <p className="mt-5 text-[15px] leading-relaxed text-[var(--brand-navy)]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-7 border-t border-[var(--border)] pt-4">
                    <p className="text-sm font-bold text-[var(--brand-navy)]">
                      {item.authorName}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                      {item.customerCategory} • {item.location}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="mt-7 flex items-center justify-center gap-2">
          {Array.from({ length: snapCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => emblaApi?.scrollTo(idx)}
              aria-label={`Go to testimonial slide ${idx + 1}`}
              className={cn(
                "h-2 rounded-full transition-all duration-200 cursor-pointer",
                idx === selectedIndex
                  ? "w-7 bg-[var(--brand-blue)]"
                  : "w-2 bg-slate-300 hover:bg-slate-400"
              )}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
