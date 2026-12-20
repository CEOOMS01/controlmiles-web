// Olympus Mont Systems LLC - ControlMiles
// src/app/pricing/page.tsx
//
// 2026-12-15 (user): Basic is back, $6.99 monthly only, with automatic trips, the whole
// history and reports, for 1 vehicle. Premium adds tolls, 5 vehicles, regular trips, work
// hours and the odometer photo cycles. One phone per account at a time on every plan.
//
// 2026-12-05 (user), changed by the note above: Basic is gone. Gig drivers get Premium only, monthly
// ($9.99) or annual ($89.99 in Google Play, 25% off 12 months). The first
// 15 days of a new account are full Premium with no card
// (fn_profiles_start_trial); manual Start/Stop is part of Premium when the
// driver turns automatic detection off. Without a subscription the app drops
// to Simple mode (manual, 40 trips/month, 30 days of history, one emailed
// report) -- shown as a note, never as a free plan. Notes below that mention
// Basic are history.
//
// 2026-10-19: fleet Starter/Growth bullets follow the service x plan table
// enforced by fn_org_features (DVIR moved to Starter; the trial runs at
// Growth).
//
// 2026-10-03 pre-launch audit: every bullet below was checked against the
// code that enforces it -- Basic's PDF export is 2/month
// (check_and_log_pdf_export), Basic/Started cap at 1 vehicle and Premium at
// 5 (fn_enforce_vehicle_count_limit), fleet checkout is live
// (create-checkout-session), fleet trial is 15 days (fn_org_effective_tier).
// The App Store mention stays: the iOS build is in progress (user, 2026-10-03).
//
// Explicit user requirement (2026-09-09): add pricing to the web, for
// fleet admins, display-only for now (no real Stripe checkout yet --
// user chose "solo mostrar planes por ahora"). Numbers below are the
// output of a competitive research + cost pass done the same day:
// Gig tiers (originally $4.99/$9.99, Basic raised to $5.99 on
// 2026-09-17 as part of the tier restructuring pass -- Premium also
// gained its own 5-day free trial that day, Stripe-side only, so not
// reflected in this display-only page's copy) were reviewed against
// MileIQ ($13.99),
// Everlance ($5-10), Hurdlr ($8.34-16.67) and kept as-is -- already
// undercuts the category while offering odometer-OCR verification +
// hash-chained audit log none of them have, and infra cost (~$200-290/mo
// fixed Supabase+Vercel baseline, ~2.9%+$0.30 Stripe fee per charge)
// clears break-even at a small subscriber floor (~45 Basic / ~22
// Premium), after which margin is standard SaaS-shaped. Fleet tiers are
// new: software-only fleet GPS tracking runs $10-30/vehicle/mo at the
// basic end (as low as $4-6 for stripped-down options) up to $35-65+ for
// full platforms -- ControlMiles Fleet sits mid-market (DVIR,
// geofencing, live map, roster/revocation, audit log, Report Portal)
// without ever selling hardware, so Starter/Growth are priced above the
// cheap-tracker floor but below the enterprise ceiling. All figures are
// ControlMiles' own estimate, not financial or tax advice.
//
// Real finding + fix (2026-09-17): the Premium gigPlans card used to list
// odometer photo verification, tamper-evident trip records, and Report
// Portal access codes as Premium-exclusive. They never were -- a code
// audit found zero premiumEntitled/baseEntitled gates on any of the
// three anywhere in lib/, so every Gig tier (including the free Started
// trial) already has them. Removed those three bullets rather than
// gating the code to match, since gating would take something away from
// people already using it for free. Premium's real differentiators are
// just auto-detection, the 5-vehicle cap (vs 1), and unlimited
// PDF export/report history.

import { getTranslations, setRequestLocale } from "next-intl/server";
import { alternatesFor, socialFor } from "@/i18n/metadata";
import { LandingNav, LandingFooter } from "@/components/landing-chrome";
import { Fraunces, Public_Sans, IBM_Plex_Mono } from "next/font/google";
import { type Plan } from "@/lib/fleet-plans";
import { PlanCard } from "@/components/plan-card";
import "../landing.css";

const display = Fraunces({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const body = Public_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-sans" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono-plex" });

const gigPlans = (t: Awaited<ReturnType<typeof getTranslations>>): Plan[] => [
  {
    name: t("plans.basicName"),
    price: "$6.99",
    unit: t("perDriver"),
    tagline: t("plans.basicTagline"),
    features: [
      t("features.autoDetection"),
      t("features.manualMode"),
      t("features.perAppTagging"),
      t("features.unlimitedHistory"),
      t("features.oneVehicle"),
    ],
    cta: { label: t("startTrial"), href: "/app-required" },
  },
  {
    name: t("plans.premiumName"),
    price: "$9.99",
    unit: t("perDriver"),
    tagline: t("plans.premiumTagline"),
    features: [
      t("features.everythingBasic"),
      t("features.tolls"),
      t("features.fiveVehicles"),
      t("features.regularTrips"),
      t("features.odometerCycles"),
    ],
    cta: { label: t("startTrial"), href: "/app-required" },
  },
  {
    name: t("plans.premiumAnnualName"),
    price: "$89.99",
    unit: t("perDriverYear"),
    tagline: t("plans.premiumAnnualTagline"),
    acquisition: t("plans.annualSaving"),
    features: [t("features.everythingPremium"), t("features.oneChargeYear")],
    cta: { label: t("startTrial"), href: "/app-required" },
    highlight: true,
  },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pricing" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: alternatesFor("/pricing", locale),
    ...socialFor(t("metaTitle"), t("metaDescription"), "/pricing", locale),
  };
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pricing");
  const GIG_PLANS = gigPlans(t);

  return (
    <main
      className={`landing ${display.variable} ${body.variable} ${plexMono.variable}`}
      style={{ fontFamily: "var(--font-plex-sans), system-ui, sans-serif" }}
    >
      <LandingNav />

      {/* Antes: max-w-4xl + text-center. Eso rompía el eje de la página --
          el resto del contenido (secciones, tarjetas, nav, footer) arranca
          en el mismo borde izquierdo, y este bloque flotaba centrado en un
          contenedor más estrecho, así que al bajar la vista el texto
          saltaba de sitio. Mismo max-w-6xl y misma alineación que todo lo
          demás: una sola columna vertical de lectura. */}
      <section className="mx-auto max-w-6xl px-6 pb-4 pt-12 sm:px-10 sm:pt-16">
        <p className="mono text-xs font-medium tracking-[0.2em] text-[var(--lg-amber)]">
          {t("eyebrow")}
        </p>
        <h1 className="display mt-4 text-4xl font-semibold leading-[1.05] sm:text-5xl">
          {t("title")}
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--lg-ink-dim)]">
          {t("subtitle")}
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-8 pt-6 sm:px-10">
        <h2 className="display text-2xl font-semibold">{t("forDrivers")}</h2>
        <p className="mt-1 text-sm text-[var(--lg-ink-dim)]">
          {t("forDriversNote")}
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {GIG_PLANS.map((p, i) => (
            <PlanCard key={p.name} plan={p} index={i} mostPopular={t("bestValue")} />
          ))}
        </div>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[var(--lg-ink-dim)]">{t("onePhone")}</p>
        <div
          className="mt-6 max-w-3xl rounded-2xl border p-5"
          style={{ borderColor: "var(--lg-line)", background: "var(--lg-bg-raised)" }}
        >
          <h3 className="text-base font-semibold">{t("simpleModeTitle")}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--lg-ink-dim)]">{t("simpleModeNote")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 pt-4 sm:px-10">
        <p className="max-w-2xl text-xs leading-relaxed text-[var(--lg-ink-dim)]">
          {t("disclaimer")}
        </p>
      </section>

      <LandingFooter />
    </main>
  );
}
