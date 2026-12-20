"use client";

// Olympus Mont Systems LLC - ControlMiles
// src/components/site-analytics.tsx
//
// Page views go to Vercel Web Analytics (2026-12-19; it replaced the CGC
// Core pageview beacon, whose database is gone). Cookieless: no cookies or
// local storage, no cross-site tracking, served from our own domain
// (/_vercel/insights), so the CSP needs no change.
//
// The rules the old beacon followed still hold (security review
// 2026-10-20): pages behind a link token and a school's public enrollment
// pages (visitors are often minors; the page promises no analytics) send
// nothing; every other path has ids and long tokens masked, and only utm_*
// query parameters are kept.

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

const SKIP = /^(\/[a-z]{2})?\/(student|invite|book|portal|reset-password|auth)(\/|$)/;
const OUR_HOSTS = /(^|\.)controlmiles\.com$|^localhost$|\.vercel\.app$/;

function maskPath(path: string): string {
  return path
    .split("/")
    .map((part) =>
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(part) || /^[A-Za-z0-9_-]{20,}$/.test(part)
        ? ":id"
        : part,
    )
    .join("/");
}

function beforeSend(event: BeforeSendEvent): BeforeSendEvent | null {
  let url: URL;
  try {
    url = new URL(event.url);
  } catch {
    return null;
  }
  // A school's own address (custom domain) only ever shows its enrollment page.
  if (!OUR_HOSTS.test(url.hostname) || SKIP.test(url.pathname)) return null;
  const kept = new URLSearchParams();
  url.searchParams.forEach((value, key) => {
    if (key.startsWith("utm_")) kept.set(key, value);
  });
  const query = kept.toString();
  return { ...event, url: `${url.origin}${maskPath(url.pathname)}${query ? `?${query}` : ""}` };
}

export function SiteAnalytics() {
  return <Analytics beforeSend={beforeSend} />;
}
