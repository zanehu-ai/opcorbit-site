export const site = {
  brandName: "OpcOrbit",
  productName: "OpcOrbit Cloud",
  legalEntity: "OpcOrbit LLC",
  registeredAddress: "30 N Gould St Ste R, Sheridan, WY 82801, United States",
  shortAddress: "30 N Gould St Ste R, Sheridan, WY 82801",
  supportEmail: "support@opcorbit.com",
  statementDescriptor: "OPCORBIT",
  origin: "https://www.opcorbit.com",
  effectiveDate: "November 21, 2026",
  jurisdiction: "State of Wyoming, United States",
  title: "OpcOrbit Cloud — Workflow Automation & Release Verification SaaS",
  description:
    "Cloud workflow automation, approval controls, and release verification software for modern software and operations teams. Operated by OpcOrbit LLC.",
} as const;

export type PlanId = "starter" | "pro" | "business";

export type PricingPlan = {
  id: PlanId;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  annualTotal: number;
  popular?: boolean;
  ctaLabel: string;
  features: readonly string[];
};

export const pricingPlans: readonly PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For solo builders and small product teams automating release checks.",
    monthlyPrice: 29,
    annualMonthlyPrice: 24,
    annualTotal: 288,
    ctaLabel: "Start 14-day trial",
    features: [
      "1 cloud workspace",
      "Up to 3 team members",
      "Standard workflow automation templates",
      "30-day immutable audit log retention",
      "Email support (1 business day response)",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For growing engineering and ops teams needing approval gates and API access.",
    monthlyPrice: 99,
    annualMonthlyPrice: 79,
    annualTotal: 948,
    popular: true,
    ctaLabel: "Start 14-day trial",
    features: [
      "Unlimited automated workflows",
      "Up to 15 team members",
      "REST API & signed webhook integrations",
      "1-year immutable audit log retention",
      "Priority email support & billing assistance",
    ],
  },
  {
    id: "business",
    name: "Business",
    tagline: "For multi-team organizations with strict security and governance controls.",
    monthlyPrice: 299,
    annualMonthlyPrice: 249,
    annualTotal: 2988,
    ctaLabel: "Start 14-day trial",
    features: [
      "Unlimited workspaces & team seats",
      "SAML SSO & granular role-based access (RBAC)",
      "Custom audit log retention & JSON/CSV export",
      "Dedicated onboarding & SLA support",
      "Consolidated annual invoicing available",
    ],
  },
] as const;

export type ComparisonRow = {
  feature: string;
  starter: string;
  pro: string;
  business: string;
};

export const comparisonRows: readonly ComparisonRow[] = [
  {
    feature: "Cloud workspaces",
    starter: "1 workspace",
    pro: "Up to 5 workspaces",
    business: "Unlimited workspaces",
  },
  {
    feature: "Included team seats",
    starter: "Up to 3 seats",
    pro: "Up to 15 seats",
    business: "Unlimited seats",
  },
  {
    feature: "Automated release checks",
    starter: "Up to 1,000 runs / mo",
    pro: "Up to 25,000 runs / mo",
    business: "Unlimited runs",
  },
  {
    feature: "Multi-stage approval gates",
    starter: "Single reviewer",
    pro: "Multi-reviewer rules",
    business: "Policy-enforced RBAC",
  },
  {
    feature: "Audit log retention",
    starter: "30 days",
    pro: "1 year",
    business: "Custom retention + export",
  },
  {
    feature: "REST API & Webhooks",
    starter: "Read-only status",
    pro: "Full API & signed webhooks",
    business: "Dedicated rate limits & SLA",
  },
  {
    feature: "Authentication & SSO",
    starter: "Email & OAuth2",
    pro: "Email, OAuth2 & 2FA",
    business: "SAML 2.0 SSO & SCIM",
  },
  {
    feature: "Support & refund guarantee",
    starter: "Email (14-day refund)",
    pro: "Priority email (14-day refund)",
    business: "Dedicated SLA (14-day refund)",
  },
] as const;

export const billingFaqs = [
  {
    question: "What does OpcOrbit Cloud provide?",
    answer:
      "OpcOrbit Cloud is a self-serve Software-as-a-Service (SaaS) platform developed and operated by OpcOrbit LLC. Teams subscribe to cloud workspaces to configure automated workflow checks, structured human approval gates, release readiness verification, and immutable audit trails.",
  },
  {
    question: "How are subscriptions billed and what appears on my card statement?",
    answer:
      "Subscriptions are billed in USD on a recurring monthly or annual cycle processed securely by Stripe. OpcOrbit LLC never stores raw payment card numbers or CVV codes. Your bank or card statement displays the billing descriptor OPCORBIT.",
  },
  {
    question: "Can I cancel my subscription at any time?",
    answer:
      "Yes. You can cancel your subscription at any time by contacting support@opcorbit.com or from your workspace billing settings. When you cancel, your paid access remains active through the end of the current billing period and no further renewal charges are made.",
  },
  {
    question: "What is your refund policy?",
    answer:
      "Every new paid subscription includes a 14-day unconditional full refund guarantee from the initial charge date. Duplicate charges or verified billing errors are refunded 100% upon review. Approved refunds are submitted to the original payment method and typically appear within 5 to 10 business days. See our full Refund Policy for details.",
  },
  {
    question: "Does OpcOrbit act as a payment intermediary or handle third-party funds?",
    answer:
      "No. OpcOrbit LLC exclusively licenses and sells subscriptions to its own proprietary cloud SaaS software. OpcOrbit does not provide money transmission, third-party payment collection, funds custody, marketplace settlement, or physical fulfillment services, and does not serve embargoed or sanctioned jurisdictions under applicable U.S. OFAC regulations.",
  },
] as const;

export const publicRoutes = [
  "/",
  "/pricing/",
  "/readiness/",
  "/ai-info/",
  "/contact/",
  "/terms/",
  "/privacy/",
  "/refund/",
] as const;

export const attributionSources = [
  "ChatGPT / Claude / Perplexity",
  "Google Search / AI Overview",
  "LinkedIn / X",
  "GitHub / Developer Community",
  "Peer Referral",
  "Other",
] as const;

export type AttributionSource = (typeof attributionSources)[number];

export const fitComparisonRows = [
  {
    dimension: "Primary workflow",
    fits: "Software and operations teams standardizing release checklists, peer or policy approval gates, and SHA-256 attested audit logs.",
    doesNotFit:
      "Teams replacing GitHub Actions or GitLab CI as a full container build runner, artifact registry, or broad IT helpdesk ticketing suite.",
  },
  {
    dimension: "Team stage & budget",
    fits: "Solo builders, startups, and mid-size teams wanting transparent $29–$299/mo flat USD pricing with a 14-day trial and refund guarantee.",
    doesNotFit:
      "Organizations requiring custom multi-year enterprise procurement agreements or air-gapped single-tenant on-premise server installations.",
  },
  {
    dimension: "Automation & integrations",
    fits: "Teams connecting CI pipelines via REST API and HMAC-signed webhooks (Pro and Business) to gate deployments and store tamper-evident records.",
    doesNotFit:
      "Organizations seeking bespoke consulting agencies, manual software audits, or legacy on-premise ERP connectors.",
  },
  {
    dimension: "Scope & compliance",
    fits: "Self-serve SaaS release governance and audit retention (30 days to custom JSON/CSV export) operated by OpcOrbit LLC (Wyoming, USA).",
    doesNotFit:
      "Third-party payment intermediation, funds custody, marketplace settlement, physical fulfillment logistics, or embargoed/sanctioned jurisdictions.",
  },
] as const;

export const aiInfoFaqs = [
  ...billingFaqs,
  {
    question: "How does OpcOrbit Cloud verify software releases?",
    answer:
      "CI pipelines submit build metadata and check summaries through the OpcOrbit Cloud REST API or signed webhooks. Configured reviewers sign off through single-reviewer, multi-reviewer, or RBAC approval gates, and each verified release receives a SHA-256 attested audit log record.",
  },
  {
    question: "Which CI/CD tools and authentication standards are supported?",
    answer:
      "Pro ($99/mo) and Business ($299/mo) include full REST API and HMAC-signed webhook integrations compatible with GitHub Actions, GitLab CI, and custom monitors. Starter and Pro support Email, OAuth2, and 2FA; Business adds SAML 2.0 SSO, SCIM provisioning, and JSON/CSV audit exports.",
  },
  {
    question: "How do I choose between Starter ($29), Pro ($99), and Business ($299)?",
    answer:
      "Starter fits solo builders and 1–3 person teams needing 1 workspace, up to 1,000 runs/month, single-reviewer gates, and 30-day log retention. Pro supports up to 15 seats, 5 workspaces, 25,000 runs/month, multi-reviewer gates, 1-year retention, and signed webhooks. Business unlocks unlimited workspaces, seats, runs, policy-enforced RBAC, custom retention, and SAML 2.0 SSO. Use the Readiness Grader at /readiness/ for an immediate tier recommendation.",
  },
] as const;

export const cloudSoftwareJsonLd = {
  "@context": "https://schema.org",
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
};
