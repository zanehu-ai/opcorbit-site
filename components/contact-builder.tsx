"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { attributionSources, pricingPlans, site, type PlanId } from "@/lib/site";

const validPlans = new Set<PlanId>(["starter", "pro", "business"]);

function subscribeLocationSearch(callback: () => void) {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

function getLocationSearch() {
  return window.location.search;
}

function getServerLocationSearch() {
  return "";
}

function parseScoreParam(raw: string | null): number | null {
  if (!raw || !/^\d{1,3}$/.test(raw.trim())) return null;
  const parsed = Number.parseInt(raw.trim(), 10);
  if (!Number.isFinite(parsed) || parsed < 0 || parsed > 100) return null;
  return parsed;
}

export function ContactBuilder() {
  const locationSearch = useSyncExternalStore(
    subscribeLocationSearch,
    getLocationSearch,
    getServerLocationSearch,
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [topic, setTopic] = useState("Start 14-day free trial");
  const [planOverride, setPlanOverride] = useState<PlanId | null>(null);
  const [attribution, setAttribution] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const searchParams = new URLSearchParams(locationSearch);
  const paramPlan = searchParams.get("plan");
  const readinessScore = parseScoreParam(searchParams.get("score"));
  const initialPlan: PlanId =
    paramPlan && validPlans.has(paramPlan as PlanId) ? (paramPlan as PlanId) : "pro";
  const plan = planOverride ?? initialPlan;

  const selectedPlan = pricingPlans.find((item) => item.id === plan) ?? pricingPlans[1];
  const subject = `[OpcOrbit Cloud] ${topic} (${selectedPlan.name} Plan)`;
  const bodyLines = [
    `Topic: ${topic}`,
    `Selected Plan: ${selectedPlan.name} ($${selectedPlan.monthlyPrice}/mo USD)`,
    ...(readinessScore !== null ? [`Readiness Grader Score: ${readinessScore}/100`] : []),
    `How did you first hear about OpcOrbit Cloud?: ${attribution || "(not specified)"}`,
    `Name: ${name || "(your name)"}`,
    `Work Email: ${email || "(your work email)"}`,
    `Company / Team: ${company || "(optional)"}`,
    "",
    "Details:",
    message || "Please provision a 14-day trial workspace or assist with our inquiry.",
  ].join("\n");

  const mailtoHref = `mailto:${site.supportEmail}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(bodyLines)}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(`To: ${site.supportEmail}\nSubject: ${subject}\n\n${bodyLines}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
      <h2 className="text-xl font-semibold text-zinc-950">Send a trial or support request</h2>
      <p className="mt-1.5 text-sm leading-6 text-zinc-600">
        Complete the fields below to prepare a pre-filled email to{" "}
        <a href={`mailto:${site.supportEmail}`} className="font-medium text-zinc-950 underline">
          {site.supportEmail}
        </a>
        . No password or payment card is required to request a trial.
      </p>

      {readinessScore !== null ? (
        <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-900">
          <span>Attached from Readiness Grader:</span>
          <span className="font-mono font-semibold">{readinessScore}/100</span>
        </div>
      ) : null}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-topic" className="block text-xs font-medium text-zinc-700">
            Inquiry type
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            className="mt-1.5 h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950"
          >
            <option value="Start 14-day free trial">Start 14-day free trial</option>
            <option value="Billing & invoice support">Billing &amp; invoice support</option>
            <option value="Subscription cancellation or refund">Subscription cancellation or refund</option>
            <option value="Technical & security question">Technical &amp; security question</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-plan" className="block text-xs font-medium text-zinc-700">
            SaaS plan
          </label>
          <select
            id="contact-plan"
            value={plan}
            onChange={(event) => setPlanOverride(event.target.value as PlanId)}
            className="mt-1.5 h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950"
          >
            {pricingPlans.map((item) => (
              <option key={item.id} value={item.id}>
                {`${item.name} — $${item.monthlyPrice}/mo USD`}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-700">
            Full name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Alex Rivera"
            className="mt-1.5 h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950 placeholder:text-zinc-400"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-700">
            Work email
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="alex@company.com"
            className="mt-1.5 h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950 placeholder:text-zinc-400"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-company" className="block text-xs font-medium text-zinc-700">
            Company or organization (optional)
          </label>
          <input
            id="contact-company"
            type="text"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            placeholder="Acme Software Inc."
            className="mt-1.5 h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950 placeholder:text-zinc-400"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-attribution" className="block text-xs font-medium text-zinc-700">
            How did you first hear about OpcOrbit Cloud?
          </label>
          <select
            id="contact-attribution"
            value={attribution}
            onChange={(event) => setAttribution(event.target.value)}
            className="mt-1.5 h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950"
          >
            <option value="">Select source (optional)</option>
            {attributionSources.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-700">
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Share your workspace goals, billing invoice ID, or support question..."
            className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white p-3 text-sm text-zinc-950 placeholder:text-zinc-400"
          />
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Generated Trial Inquiry Summary
        </p>
        <pre className="mt-2 whitespace-pre-wrap font-mono text-xs leading-5 text-zinc-700">
          {bodyLines}
        </pre>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href={mailtoHref}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>Open Email to {site.supportEmail}</span>
        </a>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>Copied Request Details</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Copy Message</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
