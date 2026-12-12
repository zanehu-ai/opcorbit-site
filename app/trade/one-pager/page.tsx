import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Mail } from "lucide-react";
import { PrintButton } from "@/components/print-button";
import { site } from "@/lib/site";
import {
  tradeAcceptanceKpis,
  tradeBoundaries,
  tradeJsonLd,
  tradeOffer,
  tradePilotDeliverables,
  tradeSite,
} from "@/lib/trade";

export const metadata: Metadata = {
  title: {
    absolute: tradeSite.onePagerTitle,
  },
  applicationName: tradeSite.productName,
  description:
    "Printable 1-page SOW summary for OpcOrbit Trade Compliance: $2,500 4-week paid pilot across 1–2 lanes and 50–100 export shipment packs, 100% credited to Year 1 ($750–$1,000/mo; $850/mo standard).",
  alternates: {
    canonical: tradeSite.onePagerUrl,
  },
  openGraph: {
    title: tradeSite.onePagerTitle,
    description: tradeSite.description,
    url: tradeSite.onePagerUrl,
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
    title: tradeSite.onePagerTitle,
    description: tradeSite.description,
  },
};

export default function TradeOnePagerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(tradeJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 print:max-w-none print:px-0 print:py-0">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/trade/"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700 hover:text-zinc-950"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Trade Compliance Overview</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/trade/#scope"
              className="inline-flex h-10 items-center justify-center rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Scope Pilot Online
            </Link>
            <PrintButton />
          </div>
        </div>

        <article className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-10 print:rounded-none print:border-0 print:p-0">
          <header className="border-b border-zinc-200 pb-5 print:pb-3">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Executive 1-Page Pilot Summary · {site.legalEntity}
                </p>
                <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl print:text-2xl">
                  {tradeSite.productName}: 4-Week Paid Pilot SOW
                </h1>
                <p className="mt-1.5 text-sm text-zinc-600 print:text-xs">
                  Pre-shipment CI / PL / CO / SI cross-checking &amp; HS/origin rule gate upstream
                  of your 4PL control tower.
                </p>
              </div>
              <div className="shrink-0 text-left text-xs text-zinc-600 sm:text-right print:text-right">
                <p className="font-semibold text-zinc-950">{site.legalEntity}</p>
                <p>{site.shortAddress}</p>
                <p>{site.supportEmail}</p>
                <p className="font-mono text-zinc-800">{tradeSite.canonicalUrl}</p>
              </div>
            </div>
          </header>

          <div className="mt-5 grid gap-4 sm:grid-cols-3 print:mt-3 print:grid-cols-3 print:gap-3">
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 print:p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                4-Week Pilot Fee
              </p>
              <p className="mt-1 text-xl font-semibold text-zinc-950 print:text-lg">
                {tradeOffer.pilotFeeLabel} USD
              </p>
              <p className="mt-1 text-xs text-zinc-600">
                100% prepaid on SOW signing; 100% credited to Year 1 upon conversion.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 print:p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Scoped Volume
              </p>
              <p className="mt-1 text-xl font-semibold text-zinc-950 print:text-lg">
                1–2 Lanes · 50–100 Packs
              </p>
              <p className="mt-1 text-xs text-zinc-600">
                Real or historical CI, PL, CO, SI packs; capped at {tradeOffer.maxConcurrentPilots}{" "}
                concurrent pilots.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 print:p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Production SaaS Rate
              </p>
              <p className="mt-1 text-xl font-semibold text-zinc-950 print:text-lg">
                $750–$1,000/mo
              </p>
              <p className="mt-1 text-xs text-zinc-600">
                Standard tier $850/mo; convert within {tradeOffer.conversionWindowDays} days of
                pilot readout.
              </p>
            </div>
          </div>

          <section className="mt-6 print:mt-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-950">
              1. Three Hard Acceptance KPIs (Week-4 Go / No-Go Gate)
            </h2>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-3 print:grid-cols-3">
              {tradeAcceptanceKpis.map((kpi) => (
                <div key={kpi.metric} className="rounded-xl border border-zinc-200 p-3.5 print:p-2.5">
                  <p className="text-lg font-semibold text-zinc-950 print:text-base">
                    {kpi.target}
                  </p>
                  <p className="text-xs font-semibold text-zinc-900">{kpi.metric}</p>
                  <p className="mt-1 text-xs leading-4 text-zinc-600">{kpi.measurement}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 print:mt-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-950">
              2. 4-Week Delivery Schedule (Software-Assisted Onboarding)
            </h2>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-3 print:grid-cols-3">
              {tradePilotDeliverables.map((item) => (
                <div key={item.phase} className="rounded-xl border border-zinc-200 p-3.5 print:p-2.5">
                  <p className="font-mono text-[11px] font-semibold text-zinc-500">{item.phase}</p>
                  <p className="mt-0.5 text-xs font-semibold text-zinc-950">{item.title}</p>
                  <p className="mt-1 text-xs leading-4 text-zinc-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 print:mt-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-950">
              3. Neutrality, Commercial &amp; Compliance Boundaries
            </h2>
            <ul className="mt-2.5 space-y-2 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 text-xs leading-5 text-zinc-700 print:p-3">
              {tradeBoundaries.map((item) => (
                <li key={item.dimension} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-zinc-950">{item.dimension}:</strong>{" "}
                    {item.inScope} {item.outOfScope}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <footer className="mt-6 flex flex-col justify-between gap-3 border-t border-zinc-200 pt-4 text-xs text-zinc-600 sm:flex-row sm:items-center print:mt-4 print:pt-3">
            <div>
              <p>
                Operator: <span className="font-medium text-zinc-950">{site.legalEntity}</span> ·{" "}
                {site.registeredAddress} · Descriptor:{" "}
                <span className="font-mono font-medium text-zinc-950">
                  {site.statementDescriptor}
                </span>
              </p>
              <p className="mt-1">
                Legal terms:{" "}
                <Link href="/terms/" className="underline">
                  /terms/
                </Link>{" "}
                ·{" "}
                <Link href="/privacy/" className="underline">
                  /privacy/
                </Link>{" "}
                ·{" "}
                <Link href="/refund/" className="underline">
                  /refund/
                </Link>
              </p>
            </div>
            <a
              href={`mailto:${site.supportEmail}?subject=${encodeURIComponent("[OpcOrbit Trade] Request 4-Week Paid Pilot SOW")}`}
              className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 text-xs font-medium text-white hover:bg-zinc-800 print:hidden"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Request Pilot SOW</span>
            </a>
          </footer>
        </article>
      </section>
    </>
  );
}
