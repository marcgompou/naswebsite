import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

/** Métadonnées par page avec versions FR/EN et URLs canoniques. */
export function pageMetadata(opts: {
  locale: Locale;
  /** ex. "" | "contact" | "actualites/mon-slug" */
  path: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
}): Metadata {
  const suffix = opts.path ? `/${opts.path}` : "";
  const canonicalPath = `/${opts.locale}${suffix}`;

  return {
    title: opts.title[opts.locale],
    description: opts.description[opts.locale],
    alternates: {
      canonical: canonicalPath,
      languages: {
        fr: `/fr${suffix}`,
        en: `/en${suffix}`,
        "x-default": `/fr${suffix}`,
      },
    },
    openGraph: {
      title: `${opts.title[opts.locale]} | ${site.name}`,
      description: opts.description[opts.locale],
      locale: opts.locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
    },
  };
}
