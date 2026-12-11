import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cpu, Laptop, Monitor, Wrench, Briefcase } from "lucide-react";
import { ASSET_CATEGORIES } from "@/data/products";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";

const ASSET_ICONS = [Laptop, Monitor, Cpu, Wrench, Briefcase] as const;

export function AssetFinancing() {
  return (
    <section className="relative overflow-hidden bg-[var(--brand-navy)] bg-grid-dark py-20 text-white lg:py-28">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Photography Composition */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[var(--brand-navy-soft)] shadow-2xl">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/asset-financing.jpg"
                    alt="Modern laptops, tablet, monitor, and business electronics representing productive asset financing"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="border-t border-white/10 bg-[var(--brand-navy-soft)] p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7eb0ff]">
                    Computer Village, Ikeja Advantage
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    Serving technology merchants, professionals, and small
                    businesses looking to acquire productive hardware and
                    commercial tools.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Content & Asset Categories */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <SectionHeading
                eyebrow="Asset Financing"
                title="Get the Assets You Need. Move Your Ambitions Forward."
                description="Acquiring the right equipment should not stall your progress. Explore structured asset financing opportunities designed to help individuals and enterprises obtain productive tools and electronics."
                theme="dark"
              />

              <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {ASSET_CATEGORIES.map((category, idx) => {
                  const Icon = ASSET_ICONS[idx];
                  return (
                    <div
                      key={category.title}
                      className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-white/20 hover:bg-white/[0.07]"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-blue)]/25 text-[#8ab8ff]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white">
                          {category.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">
                          {category.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button asChild size="lg" variant="white">
                  <Link href="/asset-financing">
                    Explore Asset Financing
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline-light">
                  <Link href="/contact?service=Asset+Financing">
                    Make an Enquiry
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
