import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllEventSlugs,
  getEventDetail,
  getRelatedEvents,
} from "@/lib/eventAssets";
import { isLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { pageMetadata } from "@/lib/metadata";

function bodyToKeyPoints(body: string, max = 3): string[] {
  const raw = body.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
  const sentences = raw
    ? raw.map((s) => s.trim()).filter((s) => s.length > 12)
    : [body.trim()].filter(Boolean);
  return sentences.slice(0, max);
}

export function generateStaticParams() {
  const slugs = getAllEventSlugs();
  return slugs.flatMap((slug) => [
    { locale: "fr" as const, slug },
    { locale: "en" as const, slug },
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const t = getMessages(locale);
  const ev = getEventDetail(locale, slug);
  if (!ev) {
    return pageMetadata({
      locale,
      path: `evenements/${slug}`,
      title: { fr: t.events.title, en: t.events.title },
      description: { fr: t.events.notFound, en: t.events.notFound },
    });
  }
  return pageMetadata({
    locale,
    path: `evenements/${slug}`,
    title: { fr: ev.title, en: ev.title },
    description: { fr: ev.excerpt, en: ev.excerpt },
  });
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const t = getMessages(locale);
  const ev = getEventDetail(locale, slug);
  if (!ev) notFound();

  const paragraphs = ev.body.split(/\n\n+/).filter(Boolean);
  const highlights = bodyToKeyPoints(ev.body);
  const related = getRelatedEvents(locale, ev.slug, 3);

  return (
    <main id="contenu-principal" className="flex-1 bg-white">
      <header className="relative isolate min-h-[min(38vh,360px)] w-full overflow-hidden border-b border-stone-200 bg-brand-navy sm:min-h-[min(42vh,400px)]">
        <Image
          src={ev.imageSrc}
          alt={ev.imageAlt}
          fill
          priority
          className="object-cover object-center opacity-90"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/75 to-brand-navy/25"
          aria-hidden
        />
        <div className="relative z-[1] mx-auto flex min-h-[min(38vh,360px)] max-w-4xl flex-col justify-end px-4 pb-12 pt-24 sm:min-h-[min(42vh,400px)] sm:px-6 sm:pb-14 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-light/95">
            {t.news.eventKicker}
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white text-balance sm:text-4xl lg:text-[2.35rem]">
            {ev.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-200 text-pretty sm:text-lg">
            {ev.excerpt}
          </p>
        </div>
      </header>

      <div className="border-b border-stone-200 bg-stone-50/80">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
          <nav aria-label="Fil d'Ariane" className="text-sm text-brand-slate">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href={`/${locale}`}
                  className="transition hover:text-brand-navy"
                >
                  {t.nav.home}
                </Link>
              </li>
              <li aria-hidden className="text-stone-400">
                ›
              </li>
              <li>
                <Link
                  href={`/${locale}/actualites`}
                  className="transition hover:text-brand-navy"
                >
                  {t.nav.news}
                </Link>
              </li>
              <li aria-hidden className="text-stone-400">
                ›
              </li>
              <li className="max-w-[min(100%,28rem)] truncate font-medium text-brand-navy">
                {ev.title}
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <article className="lg:col-span-8">
            <section>
              <h2 className="font-serif text-xl font-semibold text-brand-navy">
                {t.events.articleDescription}
              </h2>
              <div className="mt-4 space-y-5 text-base leading-relaxed text-brand-slate text-pretty sm:text-lg">
                {paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>

            {highlights.length > 0 ? (
              <section className="mt-10">
                <h2 className="font-serif text-xl font-semibold text-brand-navy">
                  {t.events.articleHighlights}
                </h2>
                <ul className="mt-4 space-y-2 text-brand-slate">
                  {highlights.map((item) => (
                    <li key={item} className="flex gap-2 leading-relaxed">
                      <span
                        className="mt-0.5 shrink-0 text-brand-gold"
                        aria-hidden
                      >
                        ›
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </article>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6 rounded-2xl border border-stone-200 bg-stone-50/90 p-6 shadow-sm">
              <div>
                <p className="font-serif text-lg font-semibold text-brand-navy">
                  {t.events.articleSidebarTitle}
                </p>
                <p className="mt-2 text-sm text-brand-slate">
                  {t.events.articleSidebarLead}
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <Link
                  href={`/${locale}/contact`}
                  className="inline-flex items-center justify-center rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-navy/90"
                >
                  {t.events.articleContactCta}
                </Link>
                <Link
                  href={`/${locale}/actualites`}
                  className="inline-flex items-center justify-center rounded-full border border-brand-navy/20 bg-white px-5 py-2.5 text-sm font-semibold text-brand-navy transition hover:border-brand-gold hover:text-brand-gold"
                >
                  {t.news.back}
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 ? (
          <section className="mt-16 border-t border-stone-200 pt-12">
            <h2 className="font-serif text-2xl font-semibold text-brand-navy">
              {t.events.articleRelated}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/${locale}/evenements/${r.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-stone-50/50 transition hover:border-brand-gold/40 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full bg-stone-200">
                    <Image
                      src={r.imageSrc}
                      alt={r.imageAlt}
                      fill
                      className="object-cover transition duration-300 group-hover:scale-[1.02]"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
                      {t.news.eventKicker}
                    </p>
                    <p className="mt-2 font-serif text-lg font-semibold text-brand-navy transition group-hover:text-brand-gold">
                      {r.title}
                    </p>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm text-brand-slate">
                      {r.excerpt}
                    </p>
                    <span className="mt-4 text-sm font-semibold text-brand-navy underline-offset-4 group-hover:underline">
                      {t.events.viewEvent}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
