import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ConsentBanner } from "@/components/consent/consent-banner";
import { organizationSchema, localBusinessSchema, websiteSchema } from "@/lib/seo/schema";
import { GoogleAnalytics } from "@/lib/analytics/google-analytics";
import { ClickTracker } from "@/lib/analytics/click-tracker";
import { env, SITE_URL } from "@/lib/env";
import { JsonLd } from "@/components/seo/json-ld";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  /*
    Sourced from SITE_URL (NEXT_PUBLIC_SITE_URL, falling back to the production
    origin) rather than hardcoded. Hardcoding it meant every preview and staging
    deploy emitted canonical links and OG image URLs pointing at production, so
    a preview link shared for review unfurled as - and told crawlers it was -
    the live site.
  */
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Techspirex | MVP and app development for startups, from Pakistan",
    template: "%s | Techspirex",
  },
  description:
    "MVPs, web apps, and mobile apps for startups in the US, UK, and EU, built by a software team in Lahore, Pakistan. 70+ clients since 2024. MVPs from $10k.",
  keywords: [
    "MVP development company",
    "startup app development",
    "hire developers in Pakistan",
    "web development agency",
    "product engineering studio",
    "mobile app development company",
    "SaaS development",
    "software development team",
    "custom web application development",
    "Next.js development studio",
    "hire product engineers",
    "staff augmentation company",
    "dedicated software development team",
    "software development company Lahore",
  ],
  openGraph: {
    type: "website",
    siteName: "Techspirex",
    locale: "en_US",
    url: SITE_URL,
    title: "Techspirex | MVP and app development for startups, from Pakistan",
    description:
      "MVPs, web apps, and mobile apps for startups, built by a software team in Lahore. MVPs from $10k, developers from $15/hr.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Techspirex | MVP and app development for startups, from Pakistan",
    description:
      "MVPs, web apps, and mobile apps for startups. MVPs from $10k.",
  },
  // Search-engine ownership verification. Each tag is emitted only when its env
  // var is set, so no empty <meta> ships before the codes exist. Add the codes
  // from Google Search Console and Bing Webmaster Tools to enable them.
  verification: {
    ...(env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }
      : {}),
  },
};

/*
  Deliberately synchronous and free of any dynamic API (headers/cookies). This
  layout wraps every route, so a single `await headers()` here opts the entire
  site out of static prerendering - which is exactly what used to happen for the
  CSP nonce. See next.config.ts for why the nonce was retired.
*/
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [organizationSchema(), localBusinessSchema(), websiteSchema()],
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter />
        <ConsentBanner />
        <GoogleAnalytics />
        <ClickTracker />
      </body>
    </html>
  );
}
