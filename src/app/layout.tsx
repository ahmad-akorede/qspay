import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { COMPANY } from "@/data/company";
import { SITE_KEYWORDS } from "@/lib/constants";
import { getLocalBusinessSchema } from "@/lib/schema";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/shared/BackToTop";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.website.canonicalBase),
  title: {
    default: `${COMPANY.legalName} | Microfinance Institution in Ikeja, Lagos`,
    template: `%s | ${COMPANY.shortName}`,
  },
  description: COMPANY.description,
  keywords: SITE_KEYWORDS,
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: COMPANY.legalName,
    title: `${COMPANY.legalName} | Your Financial Growth, Our Commitment.`,
    description: COMPANY.description,
    images: [
      {
        url: "/images/hero-entrepreneur.jpg",
        width: 1400,
        height: 933,
        alt: `${COMPANY.legalName} — Computer Village, Ikeja, Lagos`,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getLocalBusinessSchema();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} scroll-smooth antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-white text-[var(--foreground)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
