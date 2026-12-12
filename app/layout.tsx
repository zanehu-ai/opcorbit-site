import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { pricingPlans, site } from "@/lib/site";
import "./globals.css";

const layoutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.origin}/#organization`,
      name: site.legalEntity,
      alternateName: site.brandName,
      url: site.origin,
      logo: `${site.origin}/brand/apple-touch-icon.png`,
      email: site.supportEmail,
      address: {
        "@type": "PostalAddress",
        streetAddress: "30 N Gould St Ste R",
        addressLocality: "Sheridan",
        addressRegion: "WY",
        postalCode: "82801",
        addressCountry: "US",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: site.supportEmail,
        url: `${site.origin}/contact/`,
        availableLanguage: ["English"],
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${site.origin}/#software`,
      name: site.productName,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web, Cloud SaaS",
      url: site.origin,
      description: site.description,
      provider: {
        "@id": `${site.origin}/#organization`,
      },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: "29",
        highPrice: "299",
        offerCount: String(pricingPlans.length),
        offers: pricingPlans.map((plan) => ({
          "@type": "Offer",
          name: `${site.productName} ${plan.name}`,
          price: String(plan.monthlyPrice),
          priceCurrency: "USD",
          url: `${site.origin}/pricing/`,
          description: plan.tagline,
        })),
      },
      featureList: [
        "Multi-workspace governance and role-based access control (RBAC)",
        "Structured single-reviewer, multi-reviewer, and policy-enforced approval gates",
        "SHA-256 immutable release verification and audit logs",
        "REST API and HMAC-signed webhooks for CI/CD pipelines",
        "SAML 2.0 SSO, SCIM, and JSON/CSV audit export (Business plan)",
      ],
      termsOfService: `${site.origin}/terms/`,
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: {
    default: site.title,
    template: "%s | OpcOrbit Cloud",
  },
  description: site.description,
  applicationName: site.productName,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/brand/icon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: { url: "/brand/apple-touch-icon.png", sizes: "180x180" },
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.origin,
    siteName: site.brandName,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/brand/apple-touch-icon.png",
        width: 180,
        height: 180,
        alt: "OpcOrbit logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: site.title,
    description: site.description,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--bg-page)] text-[var(--fg-primary)] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(layoutJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
