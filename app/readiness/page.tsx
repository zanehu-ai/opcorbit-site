import type { Metadata } from "next";
import Link from "next/link";
import { ReleaseReadinessTool } from "@/components/release-readiness-tool";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Release Governance & Approval-Gate Readiness Grader",
  description: `Evaluate your release approval policy, CI webhook verification, and audit retention readiness in 30 seconds. Free browser-based assessment for ${site.productName}.`,
  alternates: {
    canonical: `${site.origin}/readiness/`,
  },
};

export default function ReadinessPage() {
  return (
    <>
      <section className="border-b border-zinc-200 bg-zinc-50/70">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Interactive Release Assessment · Zero Login Required
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
            Release Governance &amp; Approval-Gate Readiness Grader
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-600">
            Benchmark your team&apos;s deployment controls in under 30 seconds. See your 0–100 readiness
            score, top governance gaps, estimated monthly hours saved, and recommended {site.productName}{" "}
            tier—plus walk through our 5-step SHA-256 release verification flow.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <ReleaseReadinessTool />

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-zinc-950">
              Need structured specs for security review or AI search comparison?
            </h2>
            <p className="mt-1 text-sm text-zinc-600">
              Review our complete capability matrix, pricing boundaries, and honest product fit guide.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/ai-info/"
              className="inline-flex h-10 items-center rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
            >
              Read AI Fact Sheet
            </Link>
            <Link
              href="/pricing/"
              className="inline-flex h-10 items-center rounded-xl bg-zinc-950 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
            >
              View Pricing ($29 – $299/mo)
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
