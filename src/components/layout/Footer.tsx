import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { FOOTER_LINKS } from "@/data/navigation";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { Container } from "@/components/shared/Container";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--brand-navy)] text-slate-300">
      <Container>
        <div className="grid grid-cols-1 gap-12 py-16 lg:grid-cols-12 lg:py-20">
          {/* Brand & Contact Column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label={COMPANY.legalName} className="inline-block">
              <BrandLogo theme="dark" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300/90">
              A customer-focused microfinance institution providing accessible
              savings, structured thrift contributions, loans, and productive
              asset financing for individuals and businesses in Lagos.
            </p>

            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7eb0ff]" />
                <span>{COMPANY.location.shortAddress}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#7eb0ff]" />
                <span>{COMPANY.contact.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#7eb0ff]" />
                <span>{COMPANY.contact.email}</span>
              </li>
            </ul>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-2.5">
              {COMPANY.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-xs font-bold text-slate-200 transition-colors hover:border-[#7eb0ff] hover:bg-white/10 hover:text-white"
                >
                  {social.name.slice(0, 2).toUpperCase()}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                Company
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {FOOTER_LINKS.company.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-slate-300 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                Personal Banking
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {FOOTER_LINKS.personalBanking.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-slate-300 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                Business Banking
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {FOOTER_LINKS.businessBanking.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-slate-300 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                Support
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {FOOTER_LINKS.support.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-slate-300 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Regulatory Notice & Bottom Bar */}
        <div className="border-t border-white/10 py-7">
          <div className="flex flex-col gap-3 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {currentYear} {COMPANY.legalName}. All rights reserved.
            </p>
            <p>{COMPANY.location.shortAddress}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
