// Olympus Mont Systems LLC - ControlMiles
// src/i18n/metadata.ts
//
// hreflang para las páginas traducidas.
//
// Sin esto, Google ve /pricing y /es/pricing como dos páginas distintas que
// dicen lo mismo y tiene que adivinar cuál mostrar a quién -- en el peor
// caso las trata como contenido duplicado. `alternates.languages` le dice
// explícitamente que son la misma página en dos idiomas, y `x-default`
// cuál servir a quien no encaje en ninguno.

import { routing } from "./routing";

const SITE = "https://controlmiles.com";

/** @param path ruta SIN prefijo de idioma, p. ej. "/pricing" o "" */
export function alternatesFor(path: string, locale: string) {
  const clean = path === "/" ? "" : path;
  const languages: Record<string, string> = {};
  for (const l of routing.locales) {
    languages[l] = l === routing.defaultLocale ? `${SITE}${clean}` : `${SITE}/${l}${clean}`;
  }
  return {
    canonical:
      locale === routing.defaultLocale ? `${SITE}${clean}` : `${SITE}/${locale}${clean}`,
    languages: { ...languages, "x-default": `${SITE}${clean}` },
  };
}

/** Social-share tags (Open Graph + Twitter) for a translated page. Without
 *  them a shared link shows no title or description. */
export function socialFor(title: string, description: string, path: string, locale: string) {
  const { canonical } = alternatesFor(path, locale);
  return {
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "ControlMiles",
      type: "website" as const,
      locale: locale === "es" ? "es_US" : "en_US",
      images: [{ url: `${SITE}/logo_controlmiles.png`, alt: "ControlMiles" }],
    },
    twitter: { card: "summary" as const, title, description },
  };
}
