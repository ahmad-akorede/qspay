import { Compass, Handshake, Headphones, PiggyBank } from "lucide-react";
import { TRUST_INDICATORS } from "@/data/products";
import { Container } from "@/components/shared/Container";

const ICONS = [Handshake, PiggyBank, Compass, Headphones] as const;

export function TrustIndicators() {
  return (
    <section
      aria-label="Core service commitments"
      className="bg-[var(--brand-navy)] text-white"
    >
      <Container>
        <div className="grid grid-cols-1 divide-y divide-white/10 py-6 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:py-8">
          {TRUST_INDICATORS.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 py-4 sm:px-5 lg:py-1 first:lg:pl-0 last:lg:pr-0"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#7eb0ff]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white">{item.title}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
