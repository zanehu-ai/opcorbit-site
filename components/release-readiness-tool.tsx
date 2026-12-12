"use client";

import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  FileCheck2,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { useState } from "react";
import { pricingPlans, site, type PlanId } from "@/lib/site";

type TeamSize = "1-3" | "4-15" | "16-50" | "50+";
type DeployFreq = "1-4" | "5-15" | "16-40" | "40+";
type ApprovalPolicy = "adhoc" | "checklist" | "single-reviewer" | "multi-stage";
type AuditRetention = "30d" | "1y" | "custom";
type CiSetup = "manual" | "ci-unsigned" | "ci-signed";

type GapItem = {
  title: string;
  severity: "High" | "Medium" | "Advisory";
  detail: string;
};

type WalkthroughStep = {
  step: number;
  label: string;
  title: string;
  summary: string;
  artifactTag: string;
  previewTitle: string;
  previewLines: readonly string[];
};

const teamSizeOptions: readonly { value: TeamSize; label: string }[] = [
  { value: "1-3", label: "1–3 engineers (solo / seed)" },
  { value: "4-15", label: "4–15 engineers (growing team)" },
  { value: "16-50", label: "16–50 engineers (multi-squad)" },
  { value: "50+", label: "50+ engineers (org-wide)" },
];

const deployFreqOptions: readonly { value: DeployFreq; label: string; weeklyMid: number }[] = [
  { value: "1-4", label: "1–4 production releases / week", weeklyMid: 3 },
  { value: "5-15", label: "5–15 production releases / week", weeklyMid: 10 },
  { value: "16-40", label: "16–40 production releases / week", weeklyMid: 25 },
  { value: "40+", label: "40+ production releases / week", weeklyMid: 48 },
];

const approvalPolicyOptions: readonly { value: ApprovalPolicy; label: string }[] = [
  { value: "adhoc", label: "Ad-hoc chat or verbal sign-off" },
  { value: "checklist", label: "Manual checklist or spreadsheet" },
  { value: "single-reviewer", label: "Single branch-protection reviewer" },
  { value: "multi-stage", label: "Policy-enforced multi-reviewer gates" },
];

const auditRetentionOptions: readonly { value: AuditRetention; label: string }[] = [
  { value: "30d", label: "30 days (internal release debugging)" },
  { value: "1y", label: "1 year (customer & SOC 2 readiness)" },
  { value: "custom", label: "Custom multi-year + JSON/CSV export" },
];

const ciSetupOptions: readonly { value: CiSetup; label: string }[] = [
  { value: "manual", label: "Manual release scripts only" },
  { value: "ci-unsigned", label: "CI tests run, no signed release webhook" },
  { value: "ci-signed", label: "Signed CI manifests + webhook verification" },
];

const walkthroughSteps: readonly WalkthroughStep[] = [
  {
    step: 1,
    label: "Workspace Setup",
    title: "01 · Workspace Setup",
    summary:
      "Create an isolated cloud workspace for your product team, assign Starter, Pro, or Business seat roles, and generate scoped API tokens without configuring servers or complex infrastructure.",
    artifactTag: "RBAC Workspace & API Scope",
    previewTitle: "POST /v1/workspaces · production-core",
    previewLines: [
      "workspace_id: ws_prod_platform_01",
      "plan_tier: Pro ($99/mo · up to 15 seats)",
      "roles: [release_lead, reviewer, ci_bot]",
      "token_scope: release:write, verify:read",
    ],
  },
  {
    step: 2,
    label: "Policy Rule",
    title: "02 · Policy Rule",
    summary:
      "Define deterministic release rules specifying required automated checks, target deployment environments, and audit retention windows before production changes ship, enforcing single reviewer, multi-reviewer, or RBAC approval gates.",
    artifactTag: "Deterministic Gate Policy",
    previewTitle: "policy.yaml · production-release-gate",
    previewLines: [
      "require_checks: [unit_tests, typecheck, security_scan]",
      "approval_gate: multi_reviewer (min_approvals: 2)",
      "block_self_approval: true",
      "audit_retention: 365_days (immutable)",
    ],
  },
  {
    step: 3,
    label: "CI Signed Manifest",
    title: "03 · CI Signed Manifest",
    summary:
      "GitHub Actions or your CI pipeline posts build metadata, commit hashes, and test pass summaries to OpcOrbit Cloud over TLS via REST API and HMAC-signed webhook payloads.",
    artifactTag: "HMAC-Signed CI Payload",
    previewTitle: "Webhook Verified · 202 Accepted",
    previewLines: [
      "service: api-gateway@v4.3.2 (commit 4d82e10)",
      "header: X-OpcOrbit-Signature: sha256=verified",
      "checks_passed: 18 / 18 (duration 42s)",
      "gate_state: PENDING_PEER_APPROVAL",
    ],
  },
  {
    step: 4,
    label: "Peer Approval Gate",
    title: "04 · Peer Approval Gate",
    summary:
      "Designated reviewers inspect the verified build summary, policy check status, and release version in one unified dashboard, issuing or blocking production approval with clear timestamped reviewer attribution.",
    artifactTag: "Attributed Human Sign-Off",
    previewTitle: "Gate Decision · Approved (2/2 Reviewers)",
    previewLines: [
      "reviewer_1: security-ops@team (Approved · 14:08 UTC)",
      "reviewer_2: release-lead@team (Approved · 14:11 UTC)",
      "median_signoff_window: 3m 48s",
      "deployment_clearance: GRANTED",
    ],
  },
  {
    step: 5,
    label: "SHA-256 Audit Log",
    title: "05 · SHA-256 Attested Audit Log",
    summary:
      "Every approved release receives a SHA-256 attested verification record stored in an immutable audit trail for thirty days, one year, or custom JSON and CSV export.",
    artifactTag: "Tamper-Evident Receipt",
    previewTitle: "Audit Receipt · Immutable Record Sealed",
    previewLines: [
      "attestation: sha256:9f3a1c8e74b0d2f18a49c0e6...",
      "policy_snapshot: production-release-gate@rev14",
      "retention_tier: 1 year immutable (+ JSON/CSV export)",
      "verification_status: ATTESTED & ARCHIVED",
    ],
  },
] as const;

function evaluateReadiness(input: {
  teamSize: TeamSize;
  deployFreq: DeployFreq;
  approvalPolicy: ApprovalPolicy;
  auditRetention: AuditRetention;
  ciSetup: CiSetup;
}) {
  const policyPoints: Record<ApprovalPolicy, number> = {
    adhoc: 8,
    checklist: 16,
    "single-reviewer": 25,
    "multi-stage": 35,
  };

  const ciPoints: Record<CiSetup, number> = {
    manual: 6,
    "ci-unsigned": 18,
    "ci-signed": 30,
  };

  const scaleComplexityRisk: Record<TeamSize, number> = {
    "1-3": 18,
    "4-15": 14,
    "16-50": 10,
    "50+": 7,
  };

  const velocityBuffer: Record<DeployFreq, number> = {
    "1-4": 9,
    "5-15": 7,
    "16-40": 5,
    "40+": 3,
  };

  const policyStrong = input.approvalPolicy === "multi-stage" || input.approvalPolicy === "single-reviewer";
  const ciStrong = input.ciSetup === "ci-signed";
  const retentionAlignment =
    input.auditRetention === "30d"
      ? 8
      : input.auditRetention === "1y"
        ? policyStrong && ciStrong
          ? 8
          : 4
        : input.approvalPolicy === "multi-stage" && ciStrong
          ? 8
          : 2;

  const rawScore =
    policyPoints[input.approvalPolicy] +
    ciPoints[input.ciSetup] +
    scaleComplexityRisk[input.teamSize] +
    velocityBuffer[input.deployFreq] +
    retentionAlignment;

  const score = Math.max(12, Math.min(100, rawScore));

  const gaps: GapItem[] = [];
  if (input.approvalPolicy === "adhoc" || input.approvalPolicy === "checklist") {
    gaps.push({
      title: "Unenforced or manual pre-release approvals",
      severity: "High",
      detail:
        "Chat sign-offs and manual spreadsheets cannot reliably block unreviewed production changes or prevent self-approval.",
    });
  } else if (input.approvalPolicy === "single-reviewer" && (input.teamSize === "16-50" || input.teamSize === "50+")) {
    gaps.push({
      title: "Single-reviewer policy bottleneck across multiple squads",
      severity: "Medium",
      detail:
        "Larger engineering orgs need multi-reviewer rules and policy-enforced RBAC so changes respect team ownership.",
    });
  }

  if (input.ciSetup !== "ci-signed") {
    gaps.push({
      title: "Unsigned CI build manifests without webhook verification",
      severity: input.ciSetup === "manual" ? "High" : "Medium",
      detail:
        "Without HMAC-signed webhook payloads and SHA-256 attestations, release receipts cannot prove CI checks matched deployed commits.",
    });
  }

  if (input.auditRetention !== "30d" && (input.approvalPolicy !== "multi-stage" || input.ciSetup !== "ci-signed")) {
    gaps.push({
      title: "Ephemeral logs vs. long-term audit retention requirements",
      severity: "High",
      detail:
        input.auditRetention === "custom"
          ? "Custom multi-year compliance audits require immutable logs with structured JSON/CSV export rather than short CI retention."
          : "Customer security reviews and SOC 2 evidence collection require at least 1 year of searchable, immutable approval records.",
    });
  }

  if (input.teamSize === "16-50" || input.teamSize === "50+") {
    gaps.push({
      title: "Multi-team workspace sprawl & SSO/SCIM offboarding risk",
      severity: "Medium",
      detail:
        "Teams above 15 seats benefit from unlimited isolated workspaces, SAML 2.0 SSO, and automated SCIM seat lifecycle controls.",
    });
  }

  if (input.deployFreq === "16-40" || input.deployFreq === "40+") {
    gaps.push({
      title: "High release cadence increasing manual coordination drag",
      severity: "Medium",
      detail:
        "At 16+ deployments per week, manual sign-off coordination slows shipping unless routed through automated CI webhook gates.",
    });
  }

  const fallbackGaps: GapItem[] = [
    {
      title: "Centralized JSON/CSV evidence export readiness",
      severity: "Advisory",
      detail:
        "Schedule quarterly audit receipt verification exports so security questionnaires take minutes instead of manual log scraping.",
    },
    {
      title: "Webhook secret rotation & delivery SLA monitoring",
      severity: "Advisory",
      detail:
        "Verify HMAC webhook signature rotation and monitor 200 OK receipt delivery across all active CI workflows.",
    },
    {
      title: "Workspace RBAC & dormant reviewer seat hygiene",
      severity: "Advisory",
      detail:
        "Review workspace approval permissions monthly to keep production sign-off authority scoped to active release leads.",
    },
  ];

  for (const fallback of fallbackGaps) {
    if (gaps.length >= 3) break;
    gaps.push(fallback);
  }

  const topGaps = gaps.slice(0, 3);

  const weeklyMid = deployFreqOptions.find((item) => item.value === input.deployFreq)?.weeklyMid ?? 10;
  const monthlyDeploys = weeklyMid * 4;
  const minutesSavedPerRelease =
    input.approvalPolicy === "adhoc" || input.ciSetup === "manual"
      ? 16
      : input.approvalPolicy === "checklist" || input.ciSetup === "ci-unsigned"
        ? 11
        : input.approvalPolicy === "single-reviewer"
          ? 7
          : 4;
  const auditPrepHours = input.auditRetention === "custom" ? 8 : input.auditRetention === "1y" ? 4 : 1.5;
  const hoursSaved = Math.round((monthlyDeploys * minutesSavedPerRelease) / 60 + auditPrepHours);

  let recommendedTierId: PlanId = "pro";
  let tierReason =
    "Supports up to 15 seats, 5 workspaces, multi-reviewer gates, 1-year immutable audit retention, and full REST API & signed webhooks.";

  if (input.teamSize === "16-50" || input.teamSize === "50+" || input.auditRetention === "custom") {
    recommendedTierId = "business";
    tierReason =
      "Unlocks unlimited workspaces and team seats, policy-enforced RBAC, SAML 2.0 SSO & SCIM, and custom audit retention with JSON/CSV export.";
  } else if (
    input.teamSize === "1-3" &&
    input.deployFreq === "1-4" &&
    input.auditRetention === "30d" &&
    input.approvalPolicy !== "multi-stage" &&
    input.ciSetup !== "ci-signed"
  ) {
    recommendedTierId = "starter";
    tierReason =
      "Covers 1 workspace, up to 3 seats, 1,000 automated release runs/month, single-reviewer gates, and 30-day immutable audit retention.";
  }

  const recommendedPlan = pricingPlans.find((plan) => plan.id === recommendedTierId) ?? pricingPlans[1];

  const statusLabel =
    score >= 75 ? "Audit-Ready" : score >= 45 ? "Developing Controls" : "High Governance Gap";

  return {
    score,
    statusLabel,
    topGaps,
    hoursSaved,
    monthlyDeploys,
    recommendedPlan,
    tierReason,
  };
}

export function ReleaseReadinessTool() {
  const [teamSize, setTeamSize] = useState<TeamSize>("4-15");
  const [deployFreq, setDeployFreq] = useState<DeployFreq>("5-15");
  const [approvalPolicy, setApprovalPolicy] = useState<ApprovalPolicy>("checklist");
  const [auditRetention, setAuditRetention] = useState<AuditRetention>("1y");
  const [ciSetup, setCiSetup] = useState<CiSetup>("ci-unsigned");
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const result = evaluateReadiness({
    teamSize,
    deployFreq,
    approvalPolicy,
    auditRetention,
    ciSetup,
  });

  const activeStep = walkthroughSteps[activeStepIndex] ?? walkthroughSteps[0];

  function applyPreset(preset: "solo" | "growing" | "enterprise") {
    if (preset === "solo") {
      setTeamSize("1-3");
      setDeployFreq("1-4");
      setApprovalPolicy("adhoc");
      setAuditRetention("30d");
      setCiSetup("manual");
      return;
    }
    if (preset === "growing") {
      setTeamSize("4-15");
      setDeployFreq("5-15");
      setApprovalPolicy("checklist");
      setAuditRetention("1y");
      setCiSetup("ci-unsigned");
      return;
    }
    setTeamSize("16-50");
    setDeployFreq("16-40");
    setApprovalPolicy("single-reviewer");
    setAuditRetention("custom");
    setCiSetup("ci-unsigned");
  }

  async function handleCopyBrief() {
    const briefText = [
      "OpcOrbit Cloud — Release Governance Readiness Audit Brief",
      `Readiness Score: ${result.score}/100 (${result.statusLabel})`,
      `Recommended Tier: ${result.recommendedPlan.name} ($${result.recommendedPlan.monthlyPrice}/mo USD · 14-day free trial)`,
      `Estimated Engineering Time Saved: ~${result.hoursSaved} hrs/month (${result.monthlyDeploys} releases/mo)`,
      "",
      "Selected Profile:",
      `- Team Size: ${teamSizeOptions.find((o) => o.value === teamSize)?.label}`,
      `- Release Frequency: ${deployFreqOptions.find((o) => o.value === deployFreq)?.label}`,
      `- Approval Policy: ${approvalPolicyOptions.find((o) => o.value === approvalPolicy)?.label}`,
      `- Audit Retention: ${auditRetentionOptions.find((o) => o.value === auditRetention)?.label}`,
      `- CI & Webhook Setup: ${ciSetupOptions.find((o) => o.value === ciSetup)?.label}`,
      "",
      "Top 3 Governance Gaps:",
      ...result.topGaps.map((gap, index) => `${index + 1}. [${gap.severity}] ${gap.title} — ${gap.detail}`),
      "",
      `Next Step: ${site.origin}/contact/?plan=${result.recommendedPlan.id}&score=${result.score}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(briefText);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      setCopiedBrief(false);
    }
  }

  const scoreToneClass =
    result.score >= 75
      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
      : result.score >= 45
        ? "border-amber-200 bg-amber-50 text-amber-800"
        : "border-rose-200 bg-rose-50 text-rose-800";

  const barToneClass =
    result.score >= 75 ? "bg-emerald-600" : result.score >= 45 ? "bg-amber-500" : "bg-rose-600";

  return (
    <div className="space-y-16">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_1.25fr]">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-zinc-950">Team Release Profile</h2>
              <p className="mt-1 text-sm text-zinc-600">
                Adjust the five controls below. All calculations run locally in your browser.
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Quick profile presets">
            <button
              type="button"
              onClick={() => applyPreset("solo")}
              className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
            >
              Preset: Solo / Seed (1–3)
            </button>
            <button
              type="button"
              onClick={() => applyPreset("growing")}
              className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
            >
              Preset: Growing Team (4–15)
            </button>
            <button
              type="button"
              onClick={() => applyPreset("enterprise")}
              className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
            >
              Preset: Multi-Squad (16–50)
            </button>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="readiness-team-size" className="block text-xs font-medium text-zinc-700">
                1. Engineering team size
              </label>
              <select
                id="readiness-team-size"
                value={teamSize}
                onChange={(event) => setTeamSize(event.target.value as TeamSize)}
                className="mt-1.5 h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950"
              >
                {teamSizeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="readiness-deploy-freq" className="block text-xs font-medium text-zinc-700">
                2. Production deploy frequency per week
              </label>
              <select
                id="readiness-deploy-freq"
                value={deployFreq}
                onChange={(event) => setDeployFreq(event.target.value as DeployFreq)}
                className="mt-1.5 h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950"
              >
                {deployFreqOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="readiness-approval-policy" className="block text-xs font-medium text-zinc-700">
                3. Current release approval policy
              </label>
              <select
                id="readiness-approval-policy"
                value={approvalPolicy}
                onChange={(event) => setApprovalPolicy(event.target.value as ApprovalPolicy)}
                className="mt-1.5 h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950"
              >
                {approvalPolicyOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="readiness-audit-retention" className="block text-xs font-medium text-zinc-700">
                4. Audit log retention requirement
              </label>
              <select
                id="readiness-audit-retention"
                value={auditRetention}
                onChange={(event) => setAuditRetention(event.target.value as AuditRetention)}
                className="mt-1.5 h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950"
              >
                {auditRetentionOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="readiness-ci-setup" className="block text-xs font-medium text-zinc-700">
                5. Webhook &amp; CI pipeline setup
              </label>
              <select
                id="readiness-ci-setup"
                value={ciSetup}
                onChange={(event) => setCiSetup(event.target.value as CiSetup)}
                className="mt-1.5 h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-950"
              >
                {ciSetupOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-200 pb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Release Governance Readiness Score
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
                  {result.score}
                </span>
                <span className="text-base font-medium text-zinc-500">/ 100</span>
              </div>
            </div>

            <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${scoreToneClass}`}>
              {result.score >= 75 ? (
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {result.statusLabel}
            </span>
          </div>

          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-zinc-100" aria-hidden="true">
            <div
              className={`h-full rounded-full transition-all duration-300 ${barToneClass}`}
              style={{ width: `${result.score}%` }}
            />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
              <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-500">
                <Clock className="h-3.5 w-3.5 text-zinc-700" aria-hidden="true" />
                <span>Estimated Time Saved</span>
              </div>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-zinc-950">
                ~{result.hoursSaved} hrs / mo
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Across ~{result.monthlyDeploys} releases/mo + audit prep
              </p>
            </div>

            <div className="rounded-xl border border-zinc-950 bg-zinc-950 p-4 text-white">
              <div className="flex items-center justify-between gap-2 text-xs font-medium text-zinc-300">
                <span>Recommended Tier</span>
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-semibold text-white">
                  14-Day Trial
                </span>
              </div>
              <p className="mt-1 text-2xl font-semibold tracking-tight">
                {result.recommendedPlan.name} (${result.recommendedPlan.monthlyPrice}/mo)
              </p>
              <p className="mt-1 text-xs text-zinc-300">{result.tierReason}</p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold text-zinc-950">Top 3 Governance Gaps Identified</h3>
            <ul className="mt-3 space-y-2.5">
              {result.topGaps.map((gap, index) => (
                <li key={gap.title} className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-zinc-950">
                      {index + 1}. {gap.title}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        gap.severity === "High"
                          ? "bg-rose-100 text-rose-800"
                          : gap.severity === "Medium"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-zinc-200 text-zinc-800"
                      }`}
                    >
                      {gap.severity}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-5 text-zinc-600">{gap.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href={`/contact/?plan=${result.recommendedPlan.id}&score=${result.score}`}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
            >
              <span>
                Start {result.recommendedPlan.name} Trial (Score {result.score}/100)
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={handleCopyBrief}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
            >
              {copiedBrief ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>Copied Audit Brief</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Audit Brief</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <section
        aria-labelledby="walkthrough-heading"
        className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-8"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              5-Step Interactive Walkthrough
            </p>
            <h2 id="walkthrough-heading" className="mt-1 text-2xl font-semibold tracking-tight text-zinc-950">
              How OpcOrbit Cloud verifies every release
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600">
            <Lock className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            <span>Step {activeStep.step} of 5 · Interactive Preview</span>
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Release verification steps"
          className="mt-6 grid gap-2 sm:grid-cols-5"
        >
          {walkthroughSteps.map((step, index) => {
            const isActive = index === activeStepIndex;
            return (
              <button
                key={step.step}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStepIndex(index)}
                className={`rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                  isActive
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:text-zinc-950"
                }`}
              >
                <span className={`block font-mono text-[11px] ${isActive ? "text-zinc-300" : "text-zinc-400"}`}>
                  STEP 0{step.step}
                </span>
                <span className="mt-0.5 block">{step.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 rounded-2xl border border-zinc-200 bg-white p-6 lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-700">
                <FileCheck2 className="h-3.5 w-3.5 text-zinc-900" aria-hidden="true" />
                {activeStep.artifactTag}
              </span>
              <h3 className="mt-3 text-xl font-semibold text-zinc-950">{activeStep.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">{activeStep.summary}</p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                  disabled={activeStepIndex === 0}
                  className="inline-flex h-9 items-center gap-1 rounded-lg border border-zinc-300 bg-white px-3 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveStepIndex((prev) => Math.min(walkthroughSteps.length - 1, prev + 1))
                  }
                  disabled={activeStepIndex === walkthroughSteps.length - 1}
                  className="inline-flex h-9 items-center gap-1 rounded-lg bg-zinc-950 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>Next Step</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <Link
                href={`/contact/?plan=${result.recommendedPlan.id}&score=${result.score}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 underline underline-offset-4 hover:text-zinc-700"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Try this workflow in a 14-day trial</span>
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 text-zinc-100">
            <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-zinc-300">
                <Terminal className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                {activeStep.previewTitle}
              </span>
              <span className="font-mono text-[11px] text-zinc-400">STEP 0{activeStep.step}</span>
            </div>
            <div className="space-y-2 p-4 font-mono text-xs leading-6 text-zinc-200">
              {activeStep.previewLines.map((line) => (
                <div key={line} className="rounded-lg bg-zinc-900/90 px-3 py-1.5">
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
