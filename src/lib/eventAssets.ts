import fs from "fs";
import path from "path";
import type { Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

const IMAGE_EXT = /\.(jpe?g|png|webp|gif)$/i;

function sortImageNames(a: string, b: string): number {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
}

/** Liste les fichiers image dans `public/asset/event`. */
export function getEventImagePaths(): string[] {
  const dir = path.join(process.cwd(), "public", "asset", "event");
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => IMAGE_EXT.test(f) && !fs.statSync(path.join(dir, f)).isDirectory())
    .sort(sortImageNames)
    .map((f) => `/asset/event/${f}`);
}

export function slugFromEventFilename(filename: string): string {
  const base = filename.replace(/\.[^.]+$/i, "").trim();
  const slug = base
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug.length > 0 ? slug : "event";
}

export function slugFromPublicPath(publicPath: string): string {
  const file = publicPath.split("/").pop() ?? "";
  return slugFromEventFilename(file);
}

export type HomeEventCard = {
  slug: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  excerpt: string;
};

export function getHomeEventsForLocale(locale: Locale, limit = 4): HomeEventCard[] {
  const paths = getEventImagePaths();
  const templates = getMessages(locale).home.events;
  if (paths.length === 0) return [];
  return paths.slice(0, Math.min(limit, paths.length)).map((src, i) => {
    const copy = templates[i % templates.length]!;
    return {
      slug: slugFromPublicPath(src),
      imageSrc: src,
      imageAlt: copy.title,
      title: copy.title,
      excerpt: copy.excerpt,
    };
  });
}

export type EventDetail = {
  slug: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  excerpt: string;
  body: string;
};

export function getEventDetail(locale: Locale, slug: string): EventDetail | null {
  const paths = getEventImagePaths();
  const normalized = slug.toLowerCase();
  const idx = paths.findIndex((p) => slugFromPublicPath(p) === normalized);
  if (idx < 0) return null;
  const copy = getMessages(locale).home.events[idx % getMessages(locale).home.events.length]!;
  return {
    slug: slugFromPublicPath(paths[idx]!),
    imageSrc: paths[idx]!,
    imageAlt: copy.title,
    title: copy.title,
    excerpt: copy.excerpt,
    body: copy.body,
  };
}

export function getAllEventSlugs(): string[] {
  return getEventImagePaths().map(slugFromPublicPath);
}

/** Autres fiches événement (même source que la liste), pour bloc « Vous aimerez aussi ». */
export function getRelatedEvents(
  locale: Locale,
  excludeSlug: string,
  limit = 3,
): EventDetail[] {
  const paths = getEventImagePaths();
  const templates = getMessages(locale).home.events;
  const exclude = excludeSlug.toLowerCase();
  return paths
    .map((src, i) => ({ src, i }))
    .filter(({ src }) => slugFromPublicPath(src) !== exclude)
    .slice(0, limit)
    .map(({ src, i }) => {
      const copy = templates[i % templates.length]!;
      return {
        slug: slugFromPublicPath(src),
        imageSrc: src,
        imageAlt: copy.title,
        title: copy.title,
        excerpt: copy.excerpt,
        body: copy.body,
      };
    });
}
