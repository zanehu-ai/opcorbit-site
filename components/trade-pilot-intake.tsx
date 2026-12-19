"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { site } from "@/lib/site";
import {
  tradeAttributionSources,
  tradeBottlenecks,
  tradeLanes,
  tradePackVolumes,
} from "@/lib/trade";

export function TradePilotIntake() {
  const [lane, setLane] = useState<string>(tradeLanes[0]);
  const [packVolume, setPackVolume] = useState<string>(tradePackVolumes[0]);
  const [bottleneck, setBottleneck] = useState<string>(tradeBottlenecks[0]);
  const [attribution, setAttribution] = useState<string>("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const subject = `[OpcOrbit Trade] 4-Week Paid Pilot Scope${company.trim() ? ` — ${company.trim()}` : ""}`;
  const bodyLines = [
    "Pilot Offer: $2,500 4-week Paid Pilot (1–2 lanes, 50–100 shipment packs, 100% credited to Year 1 at $750–$1,000/mo; $850/mo standard)",
    `Priority Trade Lanes: ${lane}`,
    `Monthly Document Packs: ${packVolume}`,
    `Primary Pre-Gate Bottleneck: ${bottleneck}`,
    `How did you hear about OpcOrbit Trade Compliance?: ${attribution || "(not specified)"}`,
    `Contact Name: ${name || "(your name)"}`,
    `Work Email: ${email || "(your work email)"}`,
    `Company / 4PL Team: ${company || "(company name)"}`,
    "",
    "Control Tower / ERP & Lane Notes:",
    notes ||
      "Please share pilot onboarding slot availability (capped at 2 concurrent pilots) and the 1-page SOW.",
  ].join("\n");

  const mailtoHref = `mailto:${site.supportEmail}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(bodyLines)}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(
        `To: ${site.supportEmail}\nSubject: ${subject}\n\n${bodyLines}`,
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
      <h2 className="text-xl font-semibold text-zinc-950">
        Scope a $2,500 4-week paid pilot
      </h2>
      <p className="mt-1.5 text-sm leading-6 text-zinc-600">
        Prepare a structured pilot scope email to{" "}
        <a href={`mailto:${site.supportEmail}`} className="font-medium text-zinc-950 underline">
          {site.supportEmail}
        </a>
        . Active pilot onboarding is capped at 2 concurrent teams to protect KPI delivery.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="trade-lane" className="block text-xs font-medium text-zinc-700">
            Priority trade lanes (1–2 corridors)
          </label>
          <select
            id="trade-lane"
            value={lane}
            onChange={(event) => setLane(event.target.value)}
            className="mt-1.5 h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950"
          >
            {tradeLanes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="trade-volume" className="block text-xs font-medium text-zinc-700">
            Monthly export shipment packs
          </label>
          <select
            id="trade-volume"
            value={packVolume}
            onChange={(event) => setPackVolume(event.target.value)}
            className="mt-1.5 h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950"
          >
            {tradePackVolumes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="trade-bottleneck" className="block text-xs font-medium text-zinc-700">
            Primary pre-gate compliance bottleneck
          </label>
          <select
            id="trade-bottleneck"
            value={bottleneck}
            onChange={(event) => setBottleneck(event.target.value)}
            className="mt-1.5 h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950"
          >
            {tradeBottlenecks.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="trade-name" className="block text-xs font-medium text-zinc-700">
            Full name
          </label>
          <input
            id="trade-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Alex Chen"
            className="mt-1.5 h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950 placeholder:text-zinc-400"
          />
        </div>

        <div>
          <label htmlFor="trade-email" className="block text-xs font-medium text-zinc-700">
            Work email
          </label>
          <input
            id="trade-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="ops@company.com"
            className="mt-1.5 h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950 placeholder:text-zinc-400"
          />
        </div>

        <div>
          <label htmlFor="trade-company" className="block text-xs font-medium text-zinc-700">
            Company or 4PL team
          </label>
          <input
            id="trade-company"
            type="text"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            placeholder="Pacific Trade Operations Ltd."
            className="mt-1.5 h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950 placeholder:text-zinc-400"
          />
        </div>

        <div>
          <label htmlFor="trade-attribution" className="block text-xs font-medium text-zinc-700">
            How did you first hear about us?
          </label>
          <select
            id="trade-attribution"
            value={attribution}
            onChange={(event) => setAttribution(event.target.value)}
            className="mt-1.5 h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950"
          >
            <option value="">Select source (optional)</option>
            {tradeAttributionSources.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="trade-notes" className="block text-xs font-medium text-zinc-700">
            Control tower, sample formats, or target kick-off week
          </label>
          <textarea
            id="trade-notes"
            rows={3}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Share your upstream system (e.g. your existing TMS / ERP, NetSuite, Excel/PDF intake) and target lanes..."
            className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white p-3 text-sm text-zinc-950 placeholder:text-zinc-400"
          />
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Generated Pilot Scope Summary
        </p>
        <pre className="mt-2 overflow-x-auto whitespace-pre-wrap break-words font-mono text-xs leading-5 text-zinc-700">
          {bodyLines}
        </pre>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href={mailtoHref}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>Open Pilot Scope Email</span>
        </a>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>Copied Pilot Scope</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Copy Scope Details</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
