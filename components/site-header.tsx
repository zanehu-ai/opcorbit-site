"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "/#product", label: "Product", match: "/#product" },
  { href: "/#products", label: "Products", match: "/#products" },
  { href: "/pricing/", label: "Pricing", match: "/pricing" },
  { href: "/readiness/", label: "Readiness Grader", match: "/readiness" },
  { href: "/ai-info/", label: "AI Info", match: "/ai-info" },
  { href: "/contact/", label: "Contact", match: "/contact" },
] as const;

const tradeNavLinks = [
  { href: "/trade/#workflow", label: "Workflow", match: "/trade/#workflow" },
  { href: "/trade/#pilot", label: "4-Week Pilot", match: "/trade/#pilot" },
  { href: "/trade/#acceptance", label: "Acceptance KPIs", match: "/trade/#acceptance" },
  { href: "/trade/#boundaries", label: "Boundaries", match: "/trade/#boundaries" },
  { href: "/trade/one-pager/", label: "1-Page SOW", match: "/trade/one-pager" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isTradeRoute = pathname?.startsWith("/trade") ?? false;
  const activeLinks = isTradeRoute ? tradeNavLinks : navLinks;
  const brandHref = isTradeRoute ? "/trade/" : "/";
  const ctaHref = isTradeRoute ? "/trade/#scope" : "/contact/?plan=pro";
  const ctaLabel = isTradeRoute ? "Scope Paid Pilot" : "Start Free Trial";

  return (
    <header
      className={`sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur ${
        isTradeRoute ? "print:hidden" : ""
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={brandHref}
          className="flex shrink-0 items-center gap-2.5 rounded-md py-1"
          aria-label={isTradeRoute ? "OpcOrbit Trade Compliance home" : "OpcOrbit home"}
          onClick={() => setMobileOpen(false)}
        >
          <Image
            src="/brand/apple-touch-icon.png"
            alt=""
            width={180}
            height={180}
            priority
            className="h-7 w-7 shrink-0 rounded-md border border-zinc-200 bg-white object-contain"
          />
          <Image
            src="/brand/wordmark.png"
            alt="OpcOrbit"
            width={633}
            height={149}
            priority
            className="h-[22px] w-auto sm:h-6"
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {activeLinks.map((item) => {
            const active =
              !item.match.includes("#") && (pathname?.startsWith(item.match) ?? false);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-lg px-2 py-2 text-sm font-medium transition-colors lg:px-3.5 ${
                  active
                    ? "bg-zinc-100 text-zinc-950"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={ctaHref}
            className="inline-flex h-9 items-center justify-center rounded-lg bg-zinc-950 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
          >
            {ctaLabel}
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen ? (
        <div id="mobile-nav" className="border-t border-zinc-200 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {activeLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={ctaHref}
              className="mt-2 inline-flex h-10 items-center justify-center rounded-lg bg-zinc-950 px-4 text-sm font-medium text-white hover:bg-zinc-800"
              onClick={() => setMobileOpen(false)}
            >
              {ctaLabel}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
