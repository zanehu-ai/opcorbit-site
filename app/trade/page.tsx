import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  FileCheck2,
  FileText,
  Globe2,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { TradePilotIntake } from "@/components/trade-pilot-intake";
import { site } from "@/lib/site";
import {
  tradeAcceptanceKpis,
  tradeBoundaries,
  tradeFaqs,
  tradeJsonLd,
  tradeOffer,
  tradePilotDeliverables,
  tradeSite,
  tradeWorkflowStages,
} from "@/lib/trade";

export const metadata: Metadata = {
  title: {
    absolute: tradeSite.title,
  },
  applicationName: tradeSite.productName,
  description: tradeSite.description,
  alternates: {
    canonical: tradeSite.canonicalUrl,
  },
  openGraph: {
    title: tradeSite.title,
    description: tradeSite.description,
    url: tradeSite.canonicalUrl,
    siteName: tradeSite.productName,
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
    title: tradeSite.title,
    description: tradeSite.description,
  },
};

const sampleChecks = [
  {
    code: "CI ↔ PL WEIGHT",
    status: "Flagged",
    detail: "Net weight variance +14.2 kg across 38 cartons vs. supplier packing list",
    tone: "amber",
  },
  {
    code: "HS + 301 DRIFT",
    status: "Flagged",
    detail: "6-digit 8504.40 mapped to outdated US 10-digit suffix under stacked Section 301",
    tone: "amber",
  },
  {
    code: "HK ORIGIN RULE",
    status: "Review",
    detail: "Repackaging trigger detected — TDEC & Certificate of Non-manipulation required",
    tone: "amber",
  },
  {
    code: "CO + SI MATCH",
    status: "Verified",
    detail: "FOB Shenzhen value, consignee legal entity, and bilingual SKU table reconciled",
    tone: "emerald",
  },
] as const;

export default function TradePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(tradeJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Section 1: Hero & Pre-Gate Inspection Preview */}
      <section className="border-b border-zinc-200 bg-gradient-to-b from-zinc-50/80 to-white">
        <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1 text-xs font-medium text-zinc-700 shadow-2xs">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Software-Only Pre-Gate Layer · {site.legalEntity}</span>
              </div>
              <h1 className="mt-5 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
                Catch invoice, packing-list, and HS errors before export shipments hit the gate
              </h1>
              <p className="mt-5 text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
                {tradeSite.productName} sits upstream of your 4PL &amp; customs operations control
                tower across China, Hong Kong, and APAC corridors—reconciling supplier CI, PL, CO,
                and SI packs before goods leave the factory.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#scope"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
                >
                  <span>Scope a $2,500 4-Week Pilot</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/trade/one-pager/"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>1-Page Executive Summary</span>
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-zinc-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  $2,500 4-week pilot · 100% credited to Year 1
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  $750–$1,000/mo production ($850/mo standard)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  Strictly software-only · Zero customs brokerage
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Pre-Gate Audit Gate
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-zinc-950">
                    Pack #SHZ-HKG-2026-104 (CI · PL · CO · SI)
                  </p>
                </div>
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-900">
                  3 Exceptions Held
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {sampleChecks.map((check) => (
                  <div
                    key={check.code}
                    className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-zinc-900">
                        {check.code}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          check.tone === "emerald"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {check.tone === "emerald" ? (
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                        )}
                        {check.status}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-5 text-zinc-600">{check.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-zinc-950 px-4 py-3 text-xs text-zinc-200">
                <span>Bilingual supplier return list ready</span>
                <span className="font-mono text-emerald-400">SHA-256 Attested</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 3-Stage Pre-Gate Workflow */}
      <section id="workflow" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Upstream Pre-Gate Architecture
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
            Multiply coordinator output before consignments enter your control tower
          </h2>
          <p className="mt-3 text-base leading-7 text-zinc-600">
            Built for 4PL &amp; customs operations teams handling post-de-minimis B2B2C restocks and
            DDP consolidations across South China, Hong Kong, Vietnam, US, and EU lanes.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {tradeWorkflowStages.map((stage) => (
            <div
              key={stage.step}
              className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6"
            >
              <span className="font-mono text-xs font-semibold text-zinc-500">
                STAGE {stage.step}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-zinc-950">{stage.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600">{stage.summary}</p>
              <ul className="mt-4 space-y-2 border-t border-zinc-100 pt-4 text-xs leading-5 text-zinc-700">
                {stage.checks.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Productized $2,500 4-Week Paid Pilot & Production Pricing */}
      <section id="pilot" className="border-y border-zinc-200 bg-zinc-50/70">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
            <div className="rounded-2xl border border-zinc-950 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-zinc-950 px-3 py-1 text-xs font-medium text-white">
                  Productized Pilot Offer
                </span>
                <span className="text-xs font-medium text-emerald-700">
                  Capped at {tradeOffer.maxConcurrentPilots} concurrent pilots
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                $2,500 4-Week Paid Pilot
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                Validate measurable hours saved and mismatch detection across{" "}
                <strong className="font-semibold text-zinc-950">
                  {tradeOffer.pilotLanesScope}
                </strong>{" "}
                and{" "}
                <strong className="font-semibold text-zinc-950">
                  {tradeOffer.pilotPackVolume}
                </strong>{" "}
                with zero custom engineering lock-in.
              </p>

              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-900">
                  100% Year-1 Credit Policy
                </p>
                <p className="mt-1 text-sm leading-6 text-emerald-950">
                  Convert within {tradeOffer.conversionWindowDays} days of pilot sign-off and apply
                  100% of your $2,500 pilot fee toward Year 1 of production SaaS ({" "}
                  <span className="font-semibold">
                    {tradeOffer.monthlyRangeLabel}
                  </span>
                  , standard{" "}
                  <span className="font-semibold">{tradeOffer.monthlyStandardLabel}</span>).
                </p>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-zinc-100 pt-6 text-sm">
                <div>
                  <dt className="text-xs text-zinc-500">Pilot Scope</dt>
                  <dd className="mt-1 font-medium text-zinc-950">1–2 lanes · 50–100 packs</dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-500">Production Range</dt>
                  <dd className="mt-1 font-medium text-zinc-950">$750–$1,000/mo ($850/mo std)</dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-500">Onboarding Mode</dt>
                  <dd className="mt-1 font-medium text-zinc-950">Software-assisted onboarding</dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-500">Billing Entity</dt>
                  <dd className="mt-1 font-medium text-zinc-950">{site.legalEntity} (USD)</dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#scope"
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-zinc-950 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
                >
                  Reserve Pilot Slot
                </a>
                <Link
                  href="/trade/one-pager/"
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
                >
                  Print 1-Page SOW
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  4-Week Execution Cadence
                </p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-950">
                  Structured weekly milestones without ERP disruption
                </h3>
              </div>

              {tradePilotDeliverables.map((item) => (
                <div
                  key={item.phase}
                  className="rounded-2xl border border-zinc-200 bg-white p-6"
                >
                  <span className="font-mono text-xs font-semibold text-zinc-500">
                    {item.phase}
                  </span>
                  <h4 className="mt-1 text-base font-semibold text-zinc-950">{item.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: 3 Hard Acceptance KPIs */}
      <section id="acceptance" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Binary Go / No-Go Criteria
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
            Three hard acceptance KPIs govern Week-4 conversion
          </h2>
          <p className="mt-3 text-base leading-7 text-zinc-600">
            Every 4-week paid pilot is evaluated on objective operational metrics agreed up front—not
            vanity dashboards.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {tradeAcceptanceKpis.map((kpi) => (
            <div
              key={kpi.metric}
              className="rounded-2xl border border-zinc-200 bg-white p-6"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-950">
                <FileCheck2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950">
                {kpi.target}
              </p>
              <h3 className="mt-1 text-base font-semibold text-zinc-950">{kpi.metric}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600">{kpi.measurement}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Strict Software Boundaries & FAQs */}
      <section id="boundaries" className="border-y border-zinc-200 bg-zinc-50/70">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Neutrality &amp; Compliance Guardrails
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
              Clear software boundaries before you deploy
            </h2>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold uppercase tracking-wider text-zinc-600">
                  <th className="px-5 py-3.5">Boundary Dimension</th>
                  <th className="px-5 py-3.5">What OpcOrbit Delivers</th>
                  <th className="px-5 py-3.5">Strictly Out of Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {tradeBoundaries.map((row) => (
                  <tr key={row.dimension} className="align-top hover:bg-zinc-50/60">
                    <td className="px-5 py-4 font-medium text-zinc-950">{row.dimension}</td>
                    <td className="px-5 py-4 leading-6 text-zinc-700">{row.inScope}</td>
                    <td className="px-5 py-4 leading-6 text-zinc-600">{row.outOfScope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-14">
            <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">
              Pilot &amp; Compliance FAQ
            </h3>
            <dl className="mt-6 grid gap-6 md:grid-cols-2">
              {tradeFaqs.map((faq) => (
                <div key={faq.question} className="rounded-2xl border border-zinc-200 bg-white p-6">
                  <dt className="text-base font-semibold text-zinc-950">{faq.question}</dt>
                  <dd className="mt-2 text-sm leading-6 text-zinc-600">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Section 6: Static Scope Form & Wyoming Corporate Verification */}
      <section id="scope" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.4fr]">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Direct Pilot Intake
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                Book or scope your 4-week pilot
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                Share 1–2 lanes and sample volumes below, or send your pilot summary directly to{" "}
                <a
                  href={`mailto:${site.supportEmail}`}
                  className="font-medium text-zinc-950 underline"
                >
                  {site.supportEmail}
                </a>
                .
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-zinc-900" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-zinc-950">Software Operator (registered in Wyoming)</h3>
                  <p className="mt-1 text-sm text-zinc-700">{site.legalEntity}</p>
                  <p className="text-xs leading-5 text-zinc-600">{site.registeredAddress}</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
              <div className="flex items-start gap-3">
                <Scale className="mt-0.5 h-5 w-5 shrink-0 text-zinc-900" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-zinc-950">Commercial Terms</h3>
                  <p className="mt-1 text-xs leading-5 text-zinc-600">
                    $2,500 4-week paid pilot (100% credited to Year 1 at $750–$1,000/mo; $850/mo
                    standard). Billed in USD under statement descriptor{" "}
                    <span className="font-mono font-medium text-zinc-950">
                      {site.statementDescriptor}
                    </span>
                    .
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
              <div className="flex items-start gap-3">
                <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-zinc-900" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-zinc-950">Executive Handout</h3>
                  <p className="mt-1 text-xs leading-5 text-zinc-600">
                    Need to share internally with operations or leadership?{" "}
                    <Link
                      href="/trade/one-pager/"
                      className="font-medium text-zinc-950 underline underline-offset-4"
                    >
                      Open the printable 1-page SOW summary
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>

          <TradePilotIntake />
        </div>
      </section>
    </>
  );
}
