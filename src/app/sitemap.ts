import type { MetadataRoute } from "next";

const BASE = "https://controlmiles.com";
const PAGES = ["", "/fleet", "/pricing", "/guides/irs-mileage-rate-2026", "/guides/mileage-log-for-taxes", "/privacy", "/privacy/fleet", "/terms", "/terms/fleet", "/terms-of-use", "/delete-account", "/delete-data"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((path) => {
    const alternates = { languages: { en: `${BASE}${path}`, es: `${BASE}/es${path}` } };
    return [
      { url: `${BASE}${path}`, alternates },
      { url: `${BASE}/es${path}`, alternates },
    ];
  });
}
