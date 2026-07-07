import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollReveal } from "@/components/ScrollReveal";
import { getSortedPosts } from "@/content/blog";
import { getHomeEventsForLocale } from "@/lib/eventAssets";
import { isLocale, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const t = getMessages(locale);
  return pageMetadata({
    locale,
    path: "actualites",
    title: { fr: t.news.title, en: t.news.title },
    description: { fr: t.news.intro, en: t.news.intro },
  });
}

function formatDate(iso: string, locale: Locale) {
  try {
    return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
      dateStyle: "medium",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default async function ActualitesHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const t = getMessages(locale);
  const posts = getSortedPosts();
  const events = getHomeEventsForLocale(locale, 24);

  return (
    <main id="contenu-principal" className="flex-1 bg-stone-50">
      <PageBanner
        eyebrow={site.name}
        title={t.news.title}
        description={t.news.intro}
        imageAlt={locale === "fr" ? "Bandeau actualités NAS AFRIQUE LTD" : "NAS AFRIQUE LTD news banner"}
      />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <section aria-labelledby="actualites-articles-heading" className="scroll-mt-8">
          <h2
            id="actualites-articles-heading"
            className="font-serif text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl"
          >
            {t.news.articlesSectionTitle}
          </h2>
          <ul className="mt-10 space-y-8">
            {posts.map((post, i) => (
              <li key={post.slug}>
                <ScrollReveal variant="up" delayMs={i * 70}>
                  <article className="group overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm transition duration-500 hover:-translate-y-1 hover:border-brand-gold/35 hover:shadow-xl sm:flex sm:min-h-[14rem]">
                    <Link
                      href={`/${locale}/actualites/${post.slug}`}
                      className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-stone-200 sm:aspect-auto sm:w-[min(38%,300px)] sm:min-h-full"
                    >
                      <Image
                        src={post.imageSrc}
                        alt={post.imageAlt[locale]}
                        fill
                        sizes="(max-width: 640px) 100vw, 300px"
                        className="object-cover object-center transition duration-700 ease-out group-hover:scale-105 group-hover:brightness-[1.04]"
                      />
                      <span
                        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-brand-navy/30 to-transparent opacity-70 transition group-hover:opacity-90"
                        aria-hidden
                      />
                    </Link>
                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <time className="text-xs font-semibold uppercase tracking-wider text-brand-gold" dateTime={post.date}>
                        {formatDate(post.date, locale)}
                      </time>
                      <h3 className="mt-3 text-xl font-semibold tracking-tight text-brand-navy sm:text-2xl">
                        <Link
                          href={`/${locale}/actualites/${post.slug}`}
                          className="transition hover:text-brand-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
                        >
                          {post.title[locale]}
                        </Link>
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-slate text-pretty sm:text-base">
                        {post.excerpt[locale]}
                      </p>
                      <Link
                        href={`/${locale}/actualites/${post.slug}`}
                        className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-brand-accent underline-offset-4 transition hover:text-brand-navy hover:underline"
                      >
                        {t.news.readMore}
                        <span aria-hidden>→</span>
                      </Link>
                    </div>
                  </article>
                </ScrollReveal>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="actualites-events-heading" className="mt-20 scroll-mt-8 border-t border-stone-200/90 pt-16 sm:mt-24 sm:pt-20">
          <div className="max-w-3xl">
            <h2
              id="actualites-events-heading"
              className="font-serif text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl"
            >
              {t.news.eventsSectionTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-slate text-pretty sm:text-lg">{t.news.eventsSectionLead}</p>
          </div>

          {events.length === 0 ? (
            <p className="mt-10 rounded-2xl border border-stone-200 bg-white p-8 text-center text-sm leading-relaxed text-brand-slate">
              {t.events.emptyList}
            </p>
          ) : (
            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((ev, i) => (
                <li key={ev.slug}>
                  <ScrollReveal variant="up" delayMs={i * 60}>
                    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-brand-gold/35 hover:shadow-md">
                      <Link
                        href={`/${locale}/evenements/${ev.slug}`}
                        className="group relative aspect-[16/10] block overflow-hidden bg-stone-200"
                      >
                        <Image
                          src={ev.imageSrc}
                          alt={ev.imageAlt}
                          fill
                          className="object-cover transition duration-500 group-hover:scale-[1.04]"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy/50 to-transparent opacity-80 transition group-hover:opacity-95"
                          aria-hidden
                        />
                      </Link>
                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <h3 className="text-lg font-semibold leading-snug tracking-tight text-brand-navy">
                          <Link href={`/${locale}/evenements/${ev.slug}`} className="transition hover:text-brand-gold">
                            {ev.title}
                          </Link>
                        </h3>
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-slate text-pretty">{ev.excerpt}</p>
                        <Link
                          href={`/${locale}/evenements/${ev.slug}`}
                          className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-brand-accent underline-offset-4 transition hover:text-brand-navy hover:underline"
                        >
                          {t.home.actualitesBlock.detailCta}
                          <span aria-hidden>→</span>
                        </Link>
                      </div>
                    </article>
                  </ScrollReveal>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
