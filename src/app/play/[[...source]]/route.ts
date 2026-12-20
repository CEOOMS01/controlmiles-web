// Olympus Mont Systems LLC - ControlMiles
// src/app/play/[[...source]]/route.ts
//
// Short link to the app on Google Play (2026-12-19, user request: a link on
// our own domain instead of the long Play URL).
//   controlmiles.com/play          -> Play, utm_source=controlmiles_link
//   controlmiles.com/play/tiktok   -> Play, utm_source=tiktok
// utm_medium is always "link", so Play Console's acquisition report tells
// these apart from the download page button (button) and its QR (qr).
// 307 (temporary) on purpose: the target can change later without browsers
// having cached the old one.

import { NextResponse } from "next/server";

const PLAY_BASE = "https://play.google.com/store/apps/details?id=com.olimsys.controlmiles";

// Only short lowercase names reach Play; anything else falls back to the default.
const SOURCE = /^[a-z0-9_-]{1,40}$/;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ source?: string[] }> },
) {
  const { source } = await params;
  const raw = source?.length === 1 ? source[0].toLowerCase() : "";
  const utmSource = SOURCE.test(raw) ? raw : "controlmiles_link";
  const referrer = encodeURIComponent(`utm_source=${utmSource}&utm_medium=link`);
  return NextResponse.redirect(`${PLAY_BASE}&referrer=${referrer}`, 307);
}
