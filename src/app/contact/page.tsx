import * as React from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/shared/Container";
import { PageHero } from "@/components/shared/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Get in touch with QS PayAsYouGo International Limited in Computer Village, Ikeja, Lagos for enquiries about Savings Accounts, Thrift Savings, Target Savings, Loans, and Asset Financing.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Speak With Our Team in Computer Village, Ikeja."
        description="Have questions about our savings plans, loans, or asset financing? Reach out to our team to understand requirements, onboarding steps, and the right financial options for you."
        breadcrumbLabel="Contact Us"
      />

      <section className="bg-[var(--surface-subtle)] py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Contact Information & Map Placeholder */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[var(--border)] bg-white p-7 shadow-[var(--shadow-card)]">
                <h2 className="text-xl font-bold text-[var(--brand-navy)]">
                  Office &amp; Contact Details
                </h2>
                <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                  {COMPANY.legalName}
                </p>

                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-blue-soft)] text-[var(--brand-blue)]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[var(--brand-navy)]">
                        Office Location
                      </p>
                      <p className="mt-0.5 text-[var(--muted-foreground)]">
                        {COMPANY.location.fullAddress}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-blue-soft)] text-[var(--brand-blue)]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[var(--brand-navy)]">
                        Phone Number
                      </p>
                      <p className="mt-0.5 text-[var(--muted-foreground)]">
                        {COMPANY.contact.phone}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-blue-soft)] text-[var(--brand-blue)]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[var(--brand-navy)]">
                        Email Address
                      </p>
                      <p className="mt-0.5 text-[var(--muted-foreground)]">
                        {COMPANY.contact.email}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-blue-soft)] text-[var(--brand-blue)]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[var(--brand-navy)]">
                        Business Hours
                      </p>
                      <p className="mt-0.5 text-[var(--muted-foreground)]">
                        {COMPANY.contact.businessHours}
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-7 border-t border-[var(--border)] pt-6">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                    Social Channels
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {COMPANY.socials.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        aria-label={social.label}
                        className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--brand-navy)] transition-colors hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)]"
                      >
                        {social.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Google Maps Integration Placeholder */}
              <div className="overflow-hidden rounded-2xl border border-dashed border-[var(--border-strong)] bg-white p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-navy)] text-white">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[var(--brand-navy)]">
                      Google Maps Embed Placeholder
                    </h3>
                    <p className="text-xs text-[var(--muted-foreground)]">
                      Computer Village, Ikeja, Lagos State, Nigeria
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex h-44 flex-col items-center justify-center rounded-xl bg-[var(--surface-subtle)] bg-grid-subtle p-5 text-center border border-[var(--border)]">
                  <MapPin className="h-7 w-7 text-[var(--brand-blue)]" />
                  <p className="mt-2 text-xs font-semibold text-[var(--brand-navy)]">
                    Interactive Map Ready for Integration
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-[var(--muted-foreground)]">
                    Embed the verified Google Maps pin for QS PayAsYouGo&apos;s
                    exact Computer Village, Ikeja office address here.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-7">
              <React.Suspense
                fallback={
                  <div className="h-[520px] rounded-2xl border border-[var(--border)] bg-white p-8 shadow-[var(--shadow-card)]" />
                }
              >
                <ContactForm />
              </React.Suspense>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
