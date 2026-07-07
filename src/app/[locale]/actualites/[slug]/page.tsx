import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getPostBySlug, getRelatedPosts } from "@/content/blog";
import { isLocale, locales } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    blogPosts.map((post) => ({ locale, slug: post.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) return {};
  const locale = localeParam;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const title = post.title[locale];
  return { title: `${title} | NAS AFRIQUE LTD` };
}

export default async function NewsArticlePage({ params }: Props) {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const t = getMessages(locale);
  const title = post.title[locale];
  const excerpt = post.excerpt[locale];
  const highlights = post.highlights[locale];
  const related = getRelatedPosts(slug, 3);

  return (
    <main id="contenu-principal" className="bg-white">
      <div className="border-b border-stone-200 bg-stone-50/80">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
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
                {title}
              </li>
            </ol>
          </nav>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
            {t.nav.news}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-brand-slate">
            {new Date(post.date).toLocaleDateString(
              locale === "fr" ? "fr-FR" : "en-GB",
              { day: "numeric", month: "long", year: "numeric" },
            )}
          </p>
          <p className="mt-4 max-w-3xl text-lg text-brand-slate">{excerpt}</p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <article className="lg:col-span-8">
            <section>
              <h2 className="font-serif text-xl font-semibold text-brand-navy">
                {t.news.articleDescription}
              </h2>
              <div className="mt-4 space-y-4 text-brand-slate">
                {post.paragraphs[locale].map((p, i) => (
                  <p key={i} className="leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </section>

            <section className="mt-10">
              <h2 className="font-serif text-xl font-semibold text-brand-navy">
                {t.news.articleHighlights}
              </h2>
              <ul className="mt-4 space-y-2 text-brand-slate">
                {highlights.map((item) => (
                  <li key={item} className="flex gap-2 leading-relaxed">
                    <span className="mt-0.5 shrink-0 text-brand-gold" aria-hidden>
                      ›
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </article>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6 rounded-2xl border border-stone-200 bg-stone-50/90 p-6 shadow-sm">
              <div>
                <p className="font-serif text-lg font-semibold text-brand-navy">
                  {t.news.articleSidebarTitle}
                </p>
                <p className="mt-2 text-sm text-brand-slate">
                  {t.news.articleSidebarLead}
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <Link
                  href={`/${locale}/contact`}
                  className="inline-flex items-center justify-center rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-navy/90"
                >
                  {t.news.articleContactCta}
                </Link>
                <Link
                  href={`/${locale}/actualites`}
                  className="inline-flex items-center justify-center rounded-full border border-brand-navy/20 bg-white px-5 py-2.5 text-sm font-semibold text-brand-navy transition hover:border-brand-gold hover:text-brand-gold"
                >
                  {t.news.articleAllNewsCta}
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 ? (
          <section className="mt-16 border-t border-stone-200 pt-12">
            <h2 className="font-serif text-2xl font-semibold text-brand-navy">
              {t.news.articleRelated}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/${locale}/actualites/${r.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-stone-50/50 shadow-sm transition hover:border-brand-gold/40 hover:shadow-lg"
                >
                  <span className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-stone-200">
                    <Image
                      src={r.imageSrc}
                      alt={r.imageAlt[locale]}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                    <span
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy/50 to-transparent opacity-80"
                      aria-hidden
                    />
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
                      {t.nav.news}
                    </span>
                    <span className="mt-2 font-serif text-lg font-semibold text-brand-navy transition group-hover:text-brand-gold">
                      {r.title[locale]}
                    </span>
                    <span className="mt-2 line-clamp-3 flex-1 text-sm text-brand-slate">
                      {r.excerpt[locale]}
                    </span>
                    <span className="mt-4 text-sm font-semibold text-brand-navy underline-offset-4 group-hover:underline">
                      {t.news.readMore}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
