import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import Script from "next/script";
import { routing } from "@/i18n/routing";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, siteGraph } from "@/lib/seo";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | The State of Innovation",
    default: "The State of Innovation — Martin Pattera",
  },
  description:
    "Martin Pattera — Keynote Speaker & Podcast Host. Innovation conversations with leaders from across industries.",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!(routing.locales as readonly string[]).includes(locale)) {
    notFound();
  }

  // Without this next-intl reads the request headers and every page renders on each visit.
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={inter.variable}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <Navbar locale={locale} />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
        <JsonLd data={siteGraph()} />
        <Analytics />
        {/* Self-hosted Umami, cookieless (see privacy policy on the imprint page) */}
        <Script
          src="https://stats.state-of-innovation.com/script.js"
          data-website-id="45803a49-816d-5d12-be64-8c244aee18a9"
          data-domains="state-of-innovation.com,www.state-of-innovation.com"
          data-do-not-track="true"
        />
      </body>
    </html>
  );
}
