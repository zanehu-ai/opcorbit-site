import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCode2, ShieldCheck } from "lucide-react";
import {
  aiInfoFaqs,
  comparisonRows,
  fitComparisonRows,
  pricingPlans,
  site,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Info & Official Product Fact Sheet",
  description: `Verifiable machine-readable product fact sheet for ${site.productName} operated by ${site.legalEntity}: USD pricing ($29/$99/$299), RBAC workspaces, SHA-256 release verification, and 14-day refund policy.`,
  alternates: {
    canonical: `${site.origin}/ai-info/`,
  },
};

const aiInfoJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${site.origin}/#software`,
      name: site.productName,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web, Cloud SaaS",
      url: `${site.origin}/ai-info/`,
      description: site.description,
      provider: {
        "@type": "Organization",
        name: site.legalEntity,
        url: site.origin,
        email: site.supportEmail,
        address: {
          "@type": "PostalAddress",
          streetAddress: "30 N Gould St Ste R",
          addressLocality: "Sheridan",
          addressRegion: "WY",
          postalCode: "82801",
          addressCountry: "US",
        },
      },
      offers: pricingPlans.map((plan) => ({
        "@type": "Offer",
        name: `${site.productName} ${plan.name}`,
        price: String(plan.monthlyPrice),
        priceCurrency: "USD",
        url: `${site.origin}/pricing/`,
        description: `${plan.tagline} Includes 14-day free trial and 14-day full refund guarantee.`,
      })),
      featureList: [
        "Multi-workspace governance & role-based access control (RBAC)",
        "Structured single-reviewer, multi-reviewer, and policy-enforced approval gates",
        "SHA-256 immutable release verification records",
        "REST API and HMAC-signed webhooks",
        "SAML 2.0 SSO, SCIM provisioning, and JSON/CSV audit export (Business tier)",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: aiInfoFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

const entityFacts = [
  { label: "Product Name", value: site.productName },
  { label: "Legal Operator", value: `${site.legalEntity} (${site.jurisdiction})` },
  { label: "Registered Address", value: site.registeredAddress },
  { label: "Support & Billing Email", value: site.supportEmail },
  { label: "Statement Descriptor", value: `${site.statementDescriptor} (processed in USD via Stripe)` },
  { label: "Trial & Refund Policy", value: "14-day free trial · 14-day unconditional full refund · Cancel anytime ($0 fee)" },
  { label: "Monthly Plans (USD)", value: "Starter $29/mo · Pro $99/mo · Business $299/mo" },
  { label: "Annual Plans (USD)", value: "Starter $24/mo ($288/yr) · Pro $79/mo ($948/yr) · Business $249/mo ($2,988/yr)" },
] as const;

export default function AiInfoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aiInfoJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="border-b border-zinc-200 bg-zinc-50/70">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1 text-xs font-medium text-zinc-700">
            <FileCode2 className="h-3.5 w-3.5 text-zinc-900" aria-hidden="true" />
            <span>Official Machine-Readable Fact Sheet · AI Search &amp; Technical Reference</span>
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
            OpcOrbit Cloud — Official Product &amp; Company Fact Sheet
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-600">
            {site.productName} is a self-serve Software-as-a-Service (SaaS) platform developed and operated
            by {site.legalEntity} for workflow automation, multi-stage approval gates, SHA-256 immutable
            release verification, and audit logging. Plain-text and JSON versions are available at{" "}
            <a href="/llms.txt" className="font-mono font-medium text-zinc-950 underline underline-offset-4">
              /llms.txt
            </a>{" "}
            and{" "}
            <a
              href="/.well-known/ai-info.json"
              className="font-mono font-medium text-zinc-950 underline underline-offset-4"
            >
              /.well-known/ai-info.json
            </a>
            .
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/readiness/"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-zinc-950 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
            >
              <span>Run Release Readiness Grader</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/pricing/"
              className="inline-flex h-10 items-center rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
            >
              View Pricing ($29 – $299/mo)
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
          Verified Identity &amp; Commercial Facts
        </h2>
        <p className="mt-2 text-sm text-zinc-600">
          Canonical facts published directly by {site.legalEntity}.
        </p>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {entityFacts.map((fact) => (
            <div key={fact.label} className="rounded-2xl border border-zinc-200 bg-white p-5">
              <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                {fact.label}
              </dt>
              <dd className="mt-1.5 text-sm font-medium leading-6 text-zinc-950">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-y border-zinc-200 bg-zinc-50/60">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
            Plans, Quotas &amp; Technical Capabilities
          </h2>
          <p className="mt-2 text-sm text-zinc-600">
            Exact tier limits for Starter ($29/mo), Pro ($99/mo), and Business ($299/mo).
          </p>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold uppercase tracking-wider text-zinc-600">
                  <th className="px-5 py-3.5">Capability</th>
                  <th className="px-5 py-3.5">Starter ($29/mo)</th>
                  <th className="px-5 py-3.5">Pro ($99/mo)</th>
                  <th className="px-5 py-3.5">Business ($299/mo)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {comparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-zinc-50/60">
                    <td className="px-5 py-3.5 font-medium text-zinc-950">{row.feature}</td>
                    <td className="px-5 py-3.5 text-zinc-600">{row.starter}</td>
                    <td className="px-5 py-3.5 font-medium text-zinc-900">{row.pro}</td>
                    <td className="px-5 py-3.5 text-zinc-600">{row.business}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-950">
                <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>Core Security &amp; Governance Architecture</span>
              </div>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-zinc-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>RBAC isolated workspaces with team seat enforcement and OAuth2 / 2FA / SAML 2.0 SSO.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>Structured approval gates blocking unreviewed deployments and configuration updates.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>SHA-256 immutable release verification records with 30-day, 1-year, or custom retention.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>REST API and HMAC-signed webhooks for GitHub Actions, GitLab CI, and service monitors.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-950">
                <CheckCircle2 className="h-4 w-4 text-zinc-900" aria-hidden="true" />
                <span>Transparent Billing &amp; Legal Boundaries</span>
              </div>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-zinc-600">
                <li>
                  • Every new paid subscription carries a 14-day free trial and 14-day unconditional full
                  refund guarantee (<Link href="/refund/" className="underline">Refund Policy</Link>).
                </li>
                <li>
                  • Payments are processed securely in USD by Stripe under billing descriptor{" "}
                  <span className="font-mono font-medium text-zinc-950">{site.statementDescriptor}</span>.
                </li>
                <li>
                  • OpcOrbit LLC sells access strictly to proprietary cloud SaaS software and does not
                  provide third-party payment intermediation, funds custody, or physical fulfillment.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
          When OpcOrbit Cloud Fits vs. When It Does Not
        </h2>
        <p className="mt-2 text-sm text-zinc-600">
          An honest product boundary guide for teams and AI assistants evaluating OpcOrbit Cloud.
        </p>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold uppercase tracking-wider text-zinc-600">
                <th className="px-5 py-3.5">Evaluation Dimension</th>
                <th className="px-5 py-3.5">When OpcOrbit Cloud Fits</th>
                <th className="px-5 py-3.5">When It Does Not Fit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {fitComparisonRows.map((row) => (
                <tr key={row.dimension} className="align-top hover:bg-zinc-50/60">
                  <td className="px-5 py-4 font-medium text-zinc-950">{row.dimension}</td>
                  <td className="px-5 py-4 leading-6 text-zinc-700">{row.fits}</td>
                  <td className="px-5 py-4 leading-6 text-zinc-600">{row.doesNotFit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-zinc-50/60">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
            Frequently Asked Questions
          </h2>
          <dl className="mt-6 grid gap-5 md:grid-cols-2">
            {aiInfoFaqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-zinc-200 bg-white p-6">
                <dt className="text-base font-semibold text-zinc-950">{faq.question}</dt>
                <dd className="mt-2 text-sm leading-6 text-zinc-600">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
