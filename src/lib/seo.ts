import type { Metadata } from "next";
import { getLocale } from "./locale-server";
import { defaultLocale, locales, localizeHref, type Locale } from "./i18n";
import { site } from "./site";

/** The public address of a page: `path` is its English form ("/pricing"); the home page is the bare site address. */
export function absoluteUrl(path: string, locale: Locale): string {
  const href = localizeHref(path, locale);
  return href === "/" ? site.url : `${site.url}${href}`;
}

/**
 * The canonical link and the hreflang alternates of a page, in the page's
 * public address (English unprefixed, Arabic under /ar). The layout cannot
 * do this: it does not know the page, and English pages are served from an
 * internal /en path that redirects. `extra` adds languages published outside
 * the two locales (the Malay and Indonesian legal pages).
 */
export async function pageAlternates(path: string, extra: Record<string, string> = {}): Promise<NonNullable<Metadata["alternates"]>> {
  const locale = await getLocale();
  return {
    canonical: absoluteUrl(path, locale),
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, absoluteUrl(path, l)])),
      ...extra,
      "x-default": absoluteUrl(path, defaultLocale),
    },
  };
}
