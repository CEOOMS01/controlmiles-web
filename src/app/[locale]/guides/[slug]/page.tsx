// Olympus Mont Systems LLC - ControlMiles
// src/app/[locale]/guides/[slug]/page.tsx -- driver guides (2026-12-19):
// /guides/irs-mileage-rate-2026 and /guides/mileage-log-for-taxes, in English
// and under /es in Spanish. Content lives in src/lib/guides.ts.

import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Fraunces, Public_Sans, IBM_Plex_Mono } from "next/font/google";
import { Link } from "@/i18n/routing";
import { alternatesFor, socialFor } from "@/i18n/metadata";
import { LandingNav, LandingFooter } from "@/components/landing-chrome";
import { GUIDE_SLUGS, GUIDE_UPDATED, getGuide, type GuideBlock } from "@/lib/guides";
import "../../landing.css";

const display = Fraunces({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const body = Public_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-sans" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono-plex" });

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return GUIDE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const g = getGuide(locale, slug);
  if (!g) return {};
  const path = `/guides/${slug}`;
  const social = socialFor(g.metaTitle, g.metaDescription, path, locale);
  return {
    title: g.metaTitle,
    description: g.metaDescription,
    alternates: alternatesFor(path, locale),
    ...social,
    openGraph: { ...social.openGraph, type: "article" as const },
  };
}

function Block({ b }: { b: GuideBlock }) {
  if (b.type === "p") return <p className="mt-4 leading-relaxed text-[var(--lg-ink)]">{b.text}</p>;
  if (b.type === "ul")
    return (
      <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed">
        {b.items.map((it) => <li key={it}>{it}</li>)}
      </ul>
    );
  return (
    <div className="mt-5 overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr>
            {b.head.map((h) => (
              <th key={h} className="border-b-2 border-[var(--lg-line)] px-3 py-2 font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {b.rows.map((r) => (
            <tr key={r.join("|")}>
              {r.map((c, i) => (
                <td key={i} className="border-b border-[var(--lg-line)] px-3 py-2">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function GuidePage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const g = getGuide(locale, slug);
  if (!g) notFound();

  const url = locale === "es" ? `https://controlmiles.com/es/guides/${slug}` : `https://controlmiles.com/guides/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.metaDescription,
    inLanguage: locale,
    datePublished: GUIDE_UPDATED,
    dateModified: GUIDE_UPDATED,
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: "ControlMiles", url: "https://controlmiles.com" },
    publisher: {
      "@type": "Organization",
      name: "ControlMiles",
      logo: { "@type": "ImageObject", url: "https://controlmiles.com/logo_controlmiles.png" },
    },
  };
  const others = GUIDE_SLUGS.filter((s) => s !== slug).map((s) => ({ slug: s, title: getGuide(locale, s)!.title }));

  return (
    <main
      className={`landing ${display.variable} ${body.variable} ${plexMono.variable}`}
      style={{ fontFamily: "var(--font-plex-sans), system-ui, sans-serif" }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <LandingNav />
      <article className="mx-auto max-w-3xl px-6 py-16 sm:px-10">
        <h1 className="display text-3xl font-bold tracking-wide sm:text-4xl">{g.title}</h1>
        <p className="mt-3 text-sm text-[var(--lg-ink-dim)]">{g.updatedLabel}</p>
        <p className="mt-6 text-lg leading-relaxed">{g.lede}</p>

        {g.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="display text-2xl font-semibold">{s.heading}</h2>
            {s.blocks.map((b, i) => <Block key={i} b={b} />)}
          </section>
        ))}

        <aside className="mt-12 rounded-2xl border border-[var(--lg-line)] bg-white/60 p-6">
          <h2 className="display text-xl font-semibold">{g.ctaTitle}</h2>
          <p className="mt-2 leading-relaxed">{g.ctaBody}</p>
          <a
            href={`/play/guide_${slug.replace(/-/g, "_").slice(0, 30)}`}
            className="mt-4 inline-block rounded-full bg-[var(--lg-blue-deep)] px-5 py-2.5 text-sm font-semibold text-white"
          >
            {g.ctaButton}
          </a>
        </aside>

        <section className="mt-10">
          <h2 className="display text-lg font-semibold">{g.relatedHeading}</h2>
          <ul className="mt-2 list-disc pl-6">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/guides/${o.slug}`} className="underline">{o.title}</Link>
              </li>
            ))}
            <li><Link href="/pricing" className="underline">{locale === "es" ? "Precios de ControlMiles" : "ControlMiles pricing"}</Link></li>
          </ul>
        </section>

        <section className="mt-10 text-sm text-[var(--lg-ink-dim)]">
          <h2 className="font-semibold">{g.sourcesHeading}</h2>
          <ul className="mt-2 space-y-1">
            {g.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline">{s.label}</a>
              </li>
            ))}
          </ul>
          <p className="mt-4 italic">{g.disclaimer}</p>
        </section>
      </article>
      <LandingFooter />
    </main>
  );
}
