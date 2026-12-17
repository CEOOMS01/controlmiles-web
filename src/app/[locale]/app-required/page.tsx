// Olympus Mont Systems LLC - ControlMiles
// src/app/[locale]/app-required/page.tsx
//
// Explicit user requirement (2026-09-09): controlmiles.com is fleet-admin
// only going forward -- everyone else (gig drivers, fleet drivers)
// downloads the mobile app instead. Real bug found and fixed alongside
// this: login/actions.ts used to redirect any non-fleet_admin account
// straight to /portal/generate (the driver report-code flow, now moved
// to the mobile app's Settings screen -- see ControlMiles-app's
// generate_report_code_screen.dart) -- a stale destination that no
// longer matches what the web is for. This page replaces that redirect
// target.
//
// 2026-10-07 (user rule: gig plans are sold only in the app, fleets
// only on the web with Stripe): this is also where the Premium
// "Start 15-day free trial" buttons on /pricing land, so it is a real
// download page now -- the way Gridwise sells Plus: price on the site,
// button to the store, trial and billing in the app. It used to say "the
// app is coming soon" and "this website is for fleet admins" to people
// who had just picked a plan.
//
// 2026-12-05 (user: on launch day the web must have the app's QR code and the
// direct download link): both are built and wait behind PLAY_STORE_PUBLIC.
// The QR is public/play-qr.svg, made once by scripts/make-play-qr.mjs, and is
// shown only on wider screens: on a phone the button is the way in.
//
// 2026-12-09 (user: the page looked basic, "not like a professional page"): the app is
// live on Google Play, so the page is now a real download page in the home page's
// two-column layout: headline, the Play button and, on a computer, the QR code as a
// tear-off stub (the mileage-log paper of the rest of the site), with the app's own
// dashboard (public/app-dashboard-<en|es>.webp: the home screen of app 87, drawn by the app's own
// code on 2026-12-17; it was the old app's screen before) on the
// right and the three steps below. The button carries no Google Play artwork: the
// official badge comes from Google's Partner Marketing Hub and must not be redrawn.
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { alternatesFor } from "@/i18n/metadata";
import { Link } from "@/i18n/routing";
import { LandingNav, LandingFooter } from "@/components/landing-chrome";
import { Fraunces, Public_Sans, IBM_Plex_Mono } from "next/font/google";
import "../landing.css";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});
const body = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-plex",
});

// The direct download link. utm_medium tells the button apart from the QR
// (utm_medium=qr) in Play Console's acquisition report.
const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.olimsys.controlmiles" +
  "&referrer=utm_source%3Dcontrolmiles_web%26utm_medium%3Dbutton";

// Google's own "Get it on Google Play" badge (play.google.com/intl/en_us/badges,
// downloaded 2026-12-09; only the transparent margin around it was trimmed), in the
// page's language. Google's rules: not redrawn or recolored, at least as big as any
// other store badge, clear space around it.
const PLAY_BADGES = {
  en: { src: "/badges/google-play-en.png", width: 564, height: 168 },
  es: { src: "/badges/google-play-es.png", width: 646, height: 192 },
} as const;

function PlayButton({
  href,
  label,
  locale,
}: {
  href: string;
  label: string;
  locale: string;
}) {
  const badge = locale === "es" ? PLAY_BADGES.es : PLAY_BADGES.en;
  return (
    <a
      href={href}
      className="block w-[14.5rem] rounded-[0.9rem] transition hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--lg-blue-deep)]"
    >
      <Image
        src={badge.src}
        alt={label}
        width={badge.width}
        height={badge.height}
        className="block h-auto w-full"
      />
    </a>
  );
}

// Not a link and not Apple's badge (that is only for apps already on the App Store):
// a dashed, muted box that says it is coming.
function AppStoreSoon({ top, bottom }: { top: string; bottom: string }) {
  return (
    <div className="flex h-[4.3rem] w-[14.5rem] flex-col items-center justify-center rounded-[0.9rem] border-2 border-dashed border-[var(--lg-line)] text-[var(--lg-ink-dim)]">
      <span className="text-[0.7rem] leading-none">{top}</span>
      <span className="mt-1 text-[1.05rem] font-semibold leading-none">
        {bottom}
      </span>
    </div>
  );
}

// Dashed connector from the QR code out to a store, as in a printed flyer.
function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 40"
      className={`my-1.5 h-10 w-3 text-[var(--lg-blue-deep)] ${up ? "rotate-180" : ""}`}
    >
      <path
        d="M6 2v30"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeDasharray="3 3.5"
        fill="none"
      />
      <path d="M1.5 31 6 38l4.5-7z" fill="currentColor" />
    </svg>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "getApp" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: alternatesFor("/app-required", locale),
  };
}

export default async function AppRequiredPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("getApp");
  const steps = t.raw("steps") as string[];

  return (
    <main
      className={`landing ${display.variable} ${body.variable} ${plexMono.variable} flex min-h-screen flex-col`}
      style={{ fontFamily: "var(--font-plex-sans), system-ui, sans-serif" }}
    >
      <LandingNav />

      <section className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-6 pt-6 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pt-10">
        <div>
          <h1 className="display text-[2.6rem] font-semibold leading-[1.04] sm:text-6xl lg:text-[4rem]">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-[var(--lg-ink-dim)]">
            {t("body")}
          </p>
          <p className="mt-2 max-w-[34rem] text-xs leading-relaxed text-[var(--lg-ink-dim)]">{t("deductionNote")}</p>

          {/* Phone: the store button is the way in. */}
          <div className="mt-9 flex flex-col items-start gap-3 sm:hidden">
            <PlayButton
              href={PLAY_STORE_URL}
              label={t("googlePlay")}
              locale={locale}
            />
            <AppStoreSoon
              top={t("appStoreSoonTop")}
              bottom={t("appStoreSoonBottom")}
            />
          </div>

          {/* Computer: the QR code between the two stores, arrows out to each. */}
          <div className="mt-10 hidden sm:block">
            <div className="flex w-[14.5rem] shrink-0 flex-col items-center">
              <PlayButton
                href={PLAY_STORE_URL}
                label={t("googlePlay")}
                locale={locale}
              />
              <Arrow up />
              <div className="rounded-[1.6rem] border border-[var(--lg-line)] bg-white p-3.5 pb-3 shadow-[0_24px_48px_-26px_rgba(33,28,20,0.45)]">
                <div className="relative">
                  <Image
                    src="/play-qr.svg"
                    alt={t("qrAlt")}
                    width={196}
                    height={196}
                    unoptimized
                    className="block"
                  />
                  {/* The middle of the code is left clear (scripts/make-play-qr.mjs) for the mark. */}
                  <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-white">
                    <Image
                      src="/logo_controlmiles.png"
                      alt=""
                      width={32}
                      height={32}
                      className="rounded-lg"
                    />
                  </span>
                </div>
                <p className="mt-2.5 text-center text-sm font-semibold text-[var(--lg-ink)]">
                  {t("scanHere")}
                </p>
              </div>
              <Arrow />
              <AppStoreSoon
                top={t("appStoreSoonTop")}
                bottom={t("appStoreSoonBottom")}
              />
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-[15.5rem] sm:w-[19rem] lg:w-[21rem]">
          <Image
            src={locale === "es" ? "/app-dashboard-es.webp" : "/app-dashboard-en.webp"}
            alt={t("shotAlt")}
            width={812}
            height={1596}
            priority
            className="app-shot h-auto w-full"
          />
        </div>
      </section>

      <section className="mx-auto mt-14 w-full max-w-6xl px-6 pb-16 sm:px-10">
        <div className="border-t border-[var(--lg-line)] pt-10">
          <h2 className="display text-2xl font-semibold">{t("stepsTitle")}</h2>
          <ol className="mt-6 grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="display flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--lg-line)] bg-white text-base font-semibold text-[var(--lg-blue-deep)]">
                  {i + 1}
                </span>
                <span className="pt-1.5 text-[0.95rem] leading-relaxed text-[var(--lg-ink)]">
                  {step}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-12 text-sm leading-relaxed text-[var(--lg-ink-dim)]">
            {t("fleetNote")}{" "}
            <Link
              href="/fleet#pricing"
              className="font-semibold text-[var(--lg-blue-deep)] underline"
            >
              {t("fleetLink")}
            </Link>
          </p>
        </div>
      </section>
      <LandingFooter />
    </main>
  );
}
