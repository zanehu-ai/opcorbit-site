import { site } from "@/lib/site";

export const tradeSite = {
  productName: "OpcOrbit Trade Compliance",
  canonicalUrl: `${site.origin}/trade/`,
  onePagerUrl: `${site.origin}/trade/one-pager/`,
  title:
    "OpcOrbit Trade Compliance — Pre-Shipment Document Verification & $2,500 Paid Pilot",
  onePagerTitle:
    "OpcOrbit Trade Compliance — 1-Page Executive Pilot Summary ($2,500 / 4-Week)",
  description:
    "Pre-shipment customs documentation software for 4PL & customs operations teams. Catch CI, PL, CO, and HS mismatches before gate-in. $2,500 4-week paid pilot, 100% credited to Year 1 ($750–$1,000/mo).",
} as const;

export const tradeOffer = {
  pilotFeeUsd: 2500,
  pilotFeeLabel: "$2,500",
  pilotDuration: "4-week",
  pilotLanesScope: "1–2 priority trade lanes",
  pilotPackVolume: "50–100 export shipment packs",
  creditPolicy: "100% credited toward Year 1 SaaS subscription",
  conversionWindowDays: 14,
  monthlyMinUsd: 750,
  monthlyMaxUsd: 1000,
  monthlyStandardUsd: 850,
  monthlyRangeLabel: "$750–$1,000/mo",
  monthlyStandardLabel: "$850/mo",
  maxConcurrentPilots: 2,
  deliveryEffortCap: "<=10 hours onboarding oversight per pilot",
} as const;

export type TradeWorkflowStage = {
  step: string;
  title: string;
  summary: string;
  checks: readonly string[];
};

export const tradeWorkflowStages: readonly TradeWorkflowStage[] = [
  {
    step: "01",
    title: "Multi-Format Factory Document Intake",
    summary:
      "Ingest commercial invoices (CI), packing lists (PL), certificates of origin (CO), and shipping instructions (SI) from supplier PDFs and spreadsheets before factory gate-in.",
    checks: [
      "Extracts bilingual Chinese/English SKU descriptions, unit prices, and carton weights",
      "Flags proforma documents mistakenly submitted as final commercial invoices",
      "Captures FOB/CIF fee splits and missing 14-point commercial invoice elements",
    ],
  },
  {
    step: "02",
    title: "3-Way Cross-Document & Corridor Rule Audit",
    summary:
      "Reconcile CI, PL, CO, and SI line-by-line while running China, Hong Kong, and APAC-to-US/EU pre-gate compliance checks upstream of your existing 4PL control tower.",
    checks: [
      "Cross-checks gross/net weights, carton counts, quantities, and declared totals across CI ↔ PL ↔ SI",
      "Detects 6-digit to 8/10-digit HS drift and stacked Section 301 / destination tariff conflicts",
      "Flags Hong Kong transshipment vs. full-import triggers (TDEC & Certificate of Non-manipulation)",
    ],
  },
  {
    step: "03",
    title: "Bilingual Return Brief & Attested Approval Gate",
    summary:
      "Generate a ready-to-send English/Chinese discrepancy list for origin suppliers and lock a tamper-evident verification trail via UI, REST API, or HMAC-signed webhooks.",
    checks: [
      "One-click bilingual supplier correction checklist for Shenzhen, Vietnam, or APAC ops",
      "Structured human sign-off gate before consignments advance to customs broker filing",
      "SHA-256 attested pre-shipment audit log supporting DDP and Merchant-of-Record compliance",
    ],
  },
] as const;

export type TradePilotDeliverable = {
  phase: string;
  title: string;
  detail: string;
};

export const tradePilotDeliverables: readonly TradePilotDeliverable[] = [
  {
    phase: "Week 1",
    title: "Corridor Rule Calibration & Baseline Audit",
    detail:
      "Configure 1–2 priority trade lanes (e.g., South China / Hong Kong to US or EU) and benchmark 10–15 historical export shipment packs to establish baseline manual review minutes and error patterns.",
  },
  {
    phase: "Weeks 2–3",
    title: "Live Pre-Gate Screening (50–100 Packs)",
    detail:
      "Run software-assisted onboarding across 50–100 live or recent export shipment packs (CI, PL, CO, SI), issuing bilingual supplier discrepancy lists and exception alerts before gate-in.",
  },
  {
    phase: "Week 4",
    title: "Acceptance KPI Readout & Year-1 Rollout",
    detail:
      "Deliver an executive ROI scorecard measuring hours saved, mismatch catch rate, and customs hold prevention. Convert within 14 days to apply the full $2,500 fee as a 100% Year-1 credit toward $750–$1,000/mo ($850/mo standard).",
  },
] as const;

export type TradeAcceptanceKpi = {
  metric: string;
  target: string;
  measurement: string;
};

export const tradeAcceptanceKpis: readonly TradeAcceptanceKpi[] = [
  {
    metric: "Manual Pre-Check Time Reduction",
    target: ">= 50%",
    measurement:
      "Measured by comparing Week 1 baseline coordinator minutes per multi-SKU document pack against Weeks 2–3 software-screened packs.",
  },
  {
    metric: "High-Risk Mismatch Catch Rate",
    target: ">= 95%",
    measurement:
      "Verified detection across seeded and live CI/PL/CO/SI weight, quantity, HS classification drift, generic description, and origin rule discrepancies.",
  },
  {
    metric: "Preventable Document Holds",
    target: "0",
    measurement:
      "Zero preventable basic documentation customs holds or broker re-entry rejections on pilot-cleared export shipments during the 4-week window.",
  },
] as const;

export type TradeBoundaryRow = {
  dimension: string;
  inScope: string;
  outOfScope: string;
};

export const tradeBoundaries: readonly TradeBoundaryRow[] = [
  {
    dimension: "Control Tower Relationship",
    inScope:
      "Neutral pre-shipment software gate upstream of your existing control tower (complements platforms such as Bundle) before export shipments hit gate-in.",
    outOfScope:
      "Does not replace post-shipment visibility towers, warehouse WMS, or carrier booking systems.",
  },
  {
    dimension: "Commercial & Delivery Model",
    inScope:
      "Standardized SaaS compliance product with software-assisted onboarding ($2,500 4-week pilot credited 100% to Year 1 at $750–$1,000/mo; $850/mo standard).",
    outOfScope:
      "No unpaid custom ERP builds, no free trial customization traps, and strictly capped at 2 concurrent paid pilots.",
  },
  {
    dimension: "Logistics & Customs Neutrality",
    inScope:
      "Automated cross-document reconciliation, HS/origin rule flags, bilingual supplier return checklists, and SHA-256 audit logs.",
    outOfScope:
      "Never touches physical goods, never brokers customs entries, never solicits forwarding referrals, and never handles client funds.",
  },
  {
    dimension: "Legal Entity & Sanctions Posture",
    inScope:
      "Direct USD software licensing with OpcOrbit LLC (Sheridan, Wyoming, USA; statement descriptor OPCORBIT).",
    outOfScope:
      "Strict U.S. OFAC compliance; does not serve embargoed or sanctioned jurisdictions or restricted regional corridors.",
  },
] as const;

export const tradeFaqs = [
  {
    question: "How does the $2,500 4-week paid pilot and Year-1 credit work?",
    answer:
      "The 4-week paid pilot covers 1–2 priority lanes and 50–100 export shipment document packs for a flat $2,500 USD prepaid fee to OpcOrbit LLC. If we hit the three agreed acceptance KPIs and you convert to an annual or monthly production plan ($750–$1,000/mo depending on lane volume, $850/mo standard) within 14 days of pilot sign-off, 100% of the $2,500 pilot fee is credited directly to Year 1.",
  },
  {
    question: "Does OpcOrbit replace our 4PL control tower or customs broker?",
    answer:
      "No. OpcOrbit operates strictly as an upstream software compliance layer before gate-in. It sits in front of your control tower and customs broker so your coordinators catch incomplete factory invoices, weight mismatches, HS drift, and Hong Kong origin triggers before consignments leave the factory.",
  },
  {
    question: "Why is pilot availability capped at 2 concurrent organizations?",
    answer:
      "Each 4-week paid pilot includes direct corridor rule calibration and software-assisted onboarding against real supplier templates. Capping active pilots at two concurrent teams keeps weekly turnaround fast and protects acceptance KPI quality.",
  },
  {
    question: "Do you build free custom ERP integrations before a pilot?",
    answer:
      "No. We license standardized cloud compliance software with REST API and HMAC-signed webhook endpoints. Standard CSV, spreadsheet, and PDF intake works on Day 1 without custom engineering dependencies.",
  },
  {
    question: "What are your legal, billing, and compliance boundaries?",
    answer:
      "OpcOrbit LLC is a Wyoming, United States software company. All fees are billed in USD under statement descriptor OPCORBIT. OpcOrbit does not broker customs entries, manage physical logistics, hold third-party funds, or serve U.S. OFAC embargoed or sanctioned jurisdictions.",
  },
] as const;

export const tradeLanes = [
  "China / Hong Kong → US (DDP / B2B2C)",
  "China / APAC → EU / UK",
  "Vietnam / Southeast Asia → US / EU",
  "Multi-corridor APAC → Global",
] as const;

export const tradePackVolumes = [
  "50–100 shipment packs / mo (Pilot baseline)",
  "100–300 shipment packs / mo",
  "300–600+ shipment packs / mo",
] as const;

export const tradeBottlenecks = [
  "CI / PL / CO weight, carton & value mismatches",
  "HS classification drift & Section 301 / tariff stacks",
  "Hong Kong transshipment vs. full-import & origin rules",
  "Midnight factory chasing in Chinese & English before gate-in",
] as const;

export const tradeAttributionSources = [
  "Boardy / Executive Introduction",
  "Direct Email / Partner Referral",
  "LinkedIn / X",
  "ChatGPT / Claude / Perplexity",
  "Other",
] as const;

export const tradeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${site.origin}/trade/#software`,
      name: tradeSite.productName,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Cloud SaaS",
      url: tradeSite.canonicalUrl,
      description: tradeSite.description,
      provider: {
        "@id": `${site.origin}/#organization`,
      },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: "750",
        highPrice: "2500",
        offerCount: "2",
        offers: [
          {
            "@type": "Offer",
            name: "OpcOrbit Trade Compliance 4-Week Paid Pilot (100% Credited to Year 1)",
            price: "2500",
            priceCurrency: "USD",
            url: `${tradeSite.canonicalUrl}#pilot`,
            description:
              "4-week paid pilot across 1–2 lanes and 50–100 export shipment document packs. 100% credited to Year 1 subscription upon conversion.",
          },
          {
            "@type": "Offer",
            name: "OpcOrbit Trade Compliance Standard Production Plan (Monthly)",
            price: "850",
            priceCurrency: "USD",
            url: `${tradeSite.canonicalUrl}#pilot`,
            description:
              "Production monthly subscription ($750–$1,000/mo range; $850/mo standard) for ongoing pre-shipment document verification and API access.",
          },
        ],
      },
      featureList: [
        "3-way cross-document reconciliation across Commercial Invoice, Packing List, Certificate of Origin, and Shipping Instructions",
        "HS code drift and origin rule screening for China, Hong Kong, APAC, US, and EU corridors",
        "Bilingual Chinese/English supplier discrepancy checklists before factory gate-in",
        "SHA-256 tamper-evident pre-shipment verification logs, REST API, and HMAC-signed webhooks",
      ],
      termsOfService: `${site.origin}/terms/`,
    },
    {
      "@type": "FAQPage",
      mainEntity: tradeFaqs.map((faq) => ({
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
