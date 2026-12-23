import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve(process.cwd(), "out");

const requiredPages = [
  "index.html",
  "pricing/index.html",
  "readiness/index.html",
  "ai-info/index.html",
  "contact/index.html",
  "terms/index.html",
  "privacy/index.html",
  "refund/index.html",
  "trade/index.html",
  "trade/one-pager/index.html",
];

const forbiddenTerms = [
  "russia",
  "russian",
  "moscow",
  "cargo",
  "freight",
  "escrow",
  "coming soon",
  "draft.",
  "noindex",
  "outbound sales",
  "ad creative",
  "done-for-you",
  "[to confirm]",
  "32 n gould st",
  "wyoming-based",
  "principal registered address",
];

const globalRequired = [
  "OpcOrbit LLC",
  "30 N Gould St Ste R, Sheridan, WY 82801",
  "support@opcorbit.com",
  "/terms/",
  "/privacy/",
  "/refund/",
];

const pricingRequired = ["$29", "$99", "$299", "OPCORBIT"];

const tradeRequired = ["$2,500", "$750", "$1,000", "$850", "4-week"];

const tradeForbiddenLeaks = [
  { label: "$29", test: (raw, combinedLower) => raw.includes("$29") || combinedLower.includes("$29") },
  { label: "/pricing/", test: (_raw, combinedLower) => combinedLower.includes("/pricing/") },
  { label: '"lowPrice":"29"', test: (raw) => /"lowprice"\s*:\s*"29"/i.test(raw) },
  { label: "Release Verification", test: (_raw, combinedLower) => combinedLower.includes("release verification") },
  { label: "Workflow Automation", test: (_raw, combinedLower) => combinedLower.includes("workflow automation") },
];

function stripScriptAndStyle(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function assert(condition, message, failures) {
  if (!condition) failures.push(message);
}

function main() {
  const failures = [];

  assert(fs.existsSync(outDir), `Missing static export directory: ${outDir}`, failures);
  if (failures.length > 0) {
    console.error(failures.join("\n"));
    process.exit(1);
  }

  for (const relPath of requiredPages) {
    const absPath = path.join(outDir, relPath);
    if (!fs.existsSync(absPath)) {
      failures.push(`Missing required exported page: ${relPath}`);
      continue;
    }

    const rawHtml = fs.readFileSync(absPath, "utf8");
    const visibleText = stripScriptAndStyle(rawHtml);
    const combinedLower = `${rawHtml}\n${visibleText}`.toLowerCase();

    for (const forbidden of forbiddenTerms) {
      if (combinedLower.includes(forbidden)) {
        failures.push(`[${relPath}] contains forbidden term: "${forbidden}"`);
      }
    }

    for (const required of globalRequired) {
      if (!rawHtml.includes(required)) {
        failures.push(`[${relPath}] missing required compliance string: "${required}"`);
      }
    }

    if (relPath === "index.html" || relPath === "pricing/index.html") {
      for (const priceToken of pricingRequired) {
        if (!visibleText.includes(priceToken)) {
          failures.push(`[${relPath}] missing required pricing/descriptor text: "${priceToken}"`);
        }
      }
    }

    if (relPath === "contact/index.html") {
      for (const attributionToken of [
        "How did you first hear about OpcOrbit Cloud?",
        "ChatGPT / Claude / Perplexity",
      ]) {
        if (!visibleText.includes(attributionToken)) {
          failures.push(`[${relPath}] missing required Dark Funnel attribution UI: "${attributionToken}"`);
        }
      }
    }

    if (relPath.startsWith("trade/")) {
      for (const leak of tradeForbiddenLeaks) {
        if (leak.test(rawHtml, combinedLower)) {
          failures.push(`[${relPath}] leaked DevOps/pricing token: ${leak.label}`);
        }
      }
      for (const token of tradeRequired) {
        if (!visibleText.includes(token)) {
          failures.push(`[${relPath}] missing required Trade Compliance token: "${token}"`);
        }
      }
      if (!/"lowPrice"\s*:\s*"750"/i.test(rawHtml)) {
        failures.push(`[${relPath}] missing expected Trade JSON-LD lowPrice "750"`);
      }
    }
  }

  const robotsPath = path.join(outDir, "robots.txt");
  if (!fs.existsSync(robotsPath)) {
    failures.push("Missing out/robots.txt");
  } else {
    const robots = fs.readFileSync(robotsPath, "utf8");
    assert(robots.includes("Allow: /"), "robots.txt must include 'Allow: /'", failures);
    assert(!robots.includes("Disallow: /"), "robots.txt must not include 'Disallow: /'", failures);
    for (const bot of ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]) {
      assert(robots.includes(bot), `robots.txt missing explicit AI crawler rule for ${bot}`, failures);
    }
    assert(
      robots.includes("https://www.opcorbit.com/sitemap.xml"),
      "robots.txt must reference sitemap.xml",
      failures,
    );
  }

  const sitemapPath = path.join(outDir, "sitemap.xml");
  if (!fs.existsSync(sitemapPath)) {
    failures.push("Missing out/sitemap.xml");
  } else {
    const sitemap = fs.readFileSync(sitemapPath, "utf8");
    const expectedUrls = [
      "https://www.opcorbit.com/",
      "https://www.opcorbit.com/pricing/",
      "https://www.opcorbit.com/readiness/",
      "https://www.opcorbit.com/ai-info/",
      "https://www.opcorbit.com/contact/",
      "https://www.opcorbit.com/terms/",
      "https://www.opcorbit.com/privacy/",
      "https://www.opcorbit.com/refund/",
    ];
    for (const url of expectedUrls) {
      assert(sitemap.includes(`<loc>${url}</loc>`), `sitemap.xml missing <loc>${url}</loc>`, failures);
    }
  }

  for (const relAsset of ["llms.txt", ".well-known/ai-info.json"]) {
    const assetPath = path.join(outDir, relAsset);
    if (!fs.existsSync(assetPath)) {
      failures.push(`Missing required static AI discovery file: out/${relAsset}`);
      continue;
    }
    const content = fs.readFileSync(assetPath, "utf8");
    const lower = content.toLowerCase();
    for (const forbidden of forbiddenTerms) {
      if (lower.includes(forbidden)) {
        failures.push(`[${relAsset}] contains forbidden term: "${forbidden}"`);
      }
    }
    for (const required of ["OpcOrbit LLC", "30 N Gould St Ste R, Sheridan, WY 82801", "support@opcorbit.com"]) {
      if (!content.includes(required)) {
        failures.push(`[${relAsset}] missing required compliance string: "${required}"`);
      }
    }
    if (relAsset.endsWith(".json")) {
      try {
        JSON.parse(content);
      } catch (err) {
        failures.push(`[${relAsset}] invalid JSON: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
  }

  if (failures.length > 0) {
    console.error("Compliance checks failed:\n- " + failures.join("\n- "));
    process.exit(1);
  }

  console.log(
    `Compliance checks passed for ${requiredPages.length} pages, llms.txt, .well-known/ai-info.json, robots.txt, and sitemap.xml.`,
  );
}

main();
