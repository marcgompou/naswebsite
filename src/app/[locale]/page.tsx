import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HomeHeroSlider } from "@/components/home/HomeHeroSlider";
import { ScrollReveal } from "@/components/ScrollReveal";
import { getHeroSlides } from "@/lib/heroSlides";
import { getHomeEventsForLocale } from "@/lib/eventAssets";
import { homeSpotlightImages } from "@/lib/illustrations";
import { isLocale } from "@/lib/i18n";
import { description, getMessages } from "@/lib/messages";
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
  return pageMetadata({
    locale,
    path: "",
    title: { fr: "Accueil", en: "Home" },
    description: {
      fr: description("fr"),
      en: description("en"),
    },
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const t = getMessages(locale);
  const slides = getHeroSlides(locale);
  const slideDotLabels = slides.map((_, i) => t.home.heroGoTo(i + 1));
  const homeEvents = getHomeEventsForLocale(locale, 3);

  const pillarNumbers = ["01", "02", "03", "04"] as const;
  const vp = t.home.visualProof;

  const visualFigures = [
    { src: homeSpotlightImages.about, alt: t.home.illuAltGeology, label: vp.cap1 },
    { src: homeSpotlightImages.exploration, alt: t.home.illuAltExploration, label: vp.cap2 },
    { src: homeSpotlightImages.technology, alt: t.home.illuAltTechnology, label: vp.cap3 },
    { src: homeSpotlightImages.people, alt: t.home.illuAltEngineering, label: vp.cap4 },
  ] as const;

  return (
    <main id="contenu-principal" className="flex-1 bg-white">
      <HomeHeroSlider
        slides={slides}
        fallbackBadge={t.home.badge}
        fallbackHeadline={t.home.soleilHeadline}
        fallbackLead={t.home.heroLead}
        hrefContact={`/${locale}/contact`}
        hrefServices={`/${locale}/services`}
        labelContact={t.home.ctaContact}
        labelServices={t.home.ctaServices}
        prevLabel={t.home.heroPrev}
        nextLabel={t.home.heroNext}
        slideDotLabels={slideDotLabels}
      />

      <section className="border-b border-stone-200 bg-white py-14 sm:py-16 lg:py-20" aria-labelledby="pillars-title">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="up">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-stone-500">{site.name}</p>
              <h2
                id="pillars-title"
                className="mt-2 text-2xl font-semibold tracking-tight text-brand-navy text-balance sm:text-3xl lg:text-[2rem] lg:leading-snug"
              >
                {t.home.pillarsSectionTitle}
              </h2>
              <div className="mt-3 h-px w-10 bg-brand-gold" aria-hidden />
              <p className="mt-4 text-base leading-relaxed text-brand-slate text-pretty sm:text-lg">{t.home.pillarsIntro}</p>
            </div>
          </ScrollReveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {t.home.pillars.map((p, i) => (
              <li key={p.title} className="h-full min-h-0">
                <ScrollReveal variant="up" delayMs={i * 70}>
                  <div className="flex h-full flex-col rounded-lg border border-stone-200 bg-white p-5 transition hover:border-stone-300 sm:p-6">
                    <span className="text-[10px] font-semibold tabular-nums tracking-widest text-stone-400" aria-hidden>
                      {pillarNumbers[i] ?? "01"}
                    </span>
                    <h3 className="mt-3 text-base font-semibold tracking-tight text-brand-navy">{p.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-slate text-pretty">{p.text}</p>
                  </div>
                </ScrollReveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-stone-200 bg-stone-50 py-14 sm:py-16 lg:py-20" aria-labelledby="objectifs-title">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid auto-rows-auto gap-10 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-8">
            <ScrollReveal
              variant="up"
              className="order-1 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:max-w-none"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-stone-500">{site.name}</p>
                <h2
                  id="objectifs-title"
                  className="mt-2 text-2xl font-semibold leading-snug tracking-tight text-brand-navy text-balance sm:text-3xl"
                >
                  {t.home.objectivesTitle}
                </h2>
                <div className="mt-3 h-px w-10 bg-brand-gold" aria-hidden />
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-brand-slate sm:text-base">
                  {t.home.objectives.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-stone-400" aria-hidden />
                      <span className="text-pretty">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal
              variant="left"
              className="order-2 min-h-0 lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:h-full"
            >
              <div className="relative aspect-[4/3] h-full min-h-[220px] w-full overflow-hidden rounded-lg border border-stone-200 bg-stone-100 sm:aspect-[16/11] lg:aspect-auto lg:min-h-[min(20rem,100%)]">
                <Image
                  src={homeSpotlightImages.people}
                  alt={t.home.illuAltEngineering}
                  fill
                  className="object-cover object-[58%_22%]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </ScrollReveal>

            <div className="order-3 grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:gap-4">
              <ScrollReveal variant="up" delayMs={50}>
                <article className="flex h-full flex-col rounded-lg border border-stone-200 bg-white p-5 sm:p-6">
                  <h3 className="text-sm font-semibold tracking-tight text-brand-navy sm:text-base">
                    {t.home.audienceTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-slate text-pretty">{t.home.audience}</p>
                </article>
              </ScrollReveal>
              <ScrollReveal variant="up" delayMs={100}>
                <article className="flex h-full flex-col rounded-lg border border-stone-200 bg-white p-5 sm:p-6">
                  <h3 className="text-sm font-semibold tracking-tight text-brand-navy sm:text-base">
                    {t.home.manageTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-slate text-pretty">{t.home.manage}</p>
                </article>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-stone-800 bg-brand-navy py-14 text-white sm:py-16 lg:py-20" aria-labelledby="visual-proof-title">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="up" className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-stone-500">{vp.kicker}</p>
            <h2 id="visual-proof-title" className="mt-2 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
              {vp.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-400 text-pretty sm:text-base">{vp.lead}</p>
          </ScrollReveal>

          <ul className="mt-10 grid list-none grid-cols-2 gap-2 sm:mt-12 sm:gap-3 lg:mt-14 lg:grid-cols-4 lg:gap-4">
            {visualFigures.map((item, i) => (
              <li key={item.src}>
                <ScrollReveal variant="up" delayMs={60 + i * 55}>
                  <figure className="flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]">
                    <div className="relative aspect-[4/5] w-full bg-stone-900/40 sm:aspect-[3/4]">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="flex flex-1 flex-col border-t border-white/10 px-3 py-3 sm:px-3.5 sm:py-3.5">
                      <span className="text-[10px] font-semibold tabular-nums tracking-widest text-stone-500">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="mt-1 text-xs font-medium leading-snug text-stone-200 sm:text-sm">{item.label}</span>
                    </figcaption>
                  </figure>
                </ScrollReveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-stone-200 bg-white py-14 sm:py-16 lg:py-20" aria-labelledby="spotlight-1">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <ScrollReveal variant="left" className="order-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-stone-200 bg-stone-100">
              <Image
                src={homeSpotlightImages.exploration}
                alt={t.home.illuAltExploration}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal variant="right" className="order-2 flex flex-col lg:items-end lg:pl-4 lg:text-right">
            <h2 id="spotlight-1" className="max-w-xl text-2xl font-semibold tracking-tight text-brand-navy text-balance sm:text-3xl lg:ml-0 lg:max-w-lg">
              {t.home.spotlightExplorationTitle}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-brand-slate text-pretty lg:ml-0 lg:max-w-lg">
              {t.home.spotlightExplorationBody}
            </p>
            <div className="mt-6 lg:flex lg:w-full lg:justify-end">
              <Link
                href={`/${locale}/services`}
                className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-brand-navy transition hover:border-stone-400 hover:bg-stone-50"
              >
                {t.home.ctaExploreServices}
                <span aria-hidden className="text-stone-400">
                  →
                </span>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="border-b border-stone-200 bg-stone-50 py-14 sm:py-16 lg:py-20" aria-labelledby="spotlight-2">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <ScrollReveal variant="left" className="order-2 lg:order-1 lg:pr-4">
            <h2 id="spotlight-2" className="max-w-xl text-2xl font-semibold tracking-tight text-brand-navy text-balance sm:text-3xl">
              {t.home.spotlightDataTitle}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-brand-slate text-pretty">{t.home.spotlightDataBody}</p>
            <Link
              href={`/${locale}/contact`}
              className="mt-6 inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-brand-navy transition hover:border-stone-400 hover:bg-stone-50"
            >
              {t.home.ctaMeetTeam}
              <span aria-hidden className="text-stone-400">
                →
              </span>
            </Link>
          </ScrollReveal>
          <ScrollReveal variant="right" className="order-1 lg:order-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-stone-200 bg-stone-100">
              <Image
                src={homeSpotlightImages.about}
                alt={t.home.illuAltGeology}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {homeEvents.length > 0 ? (
        <section
          className="border-t border-stone-200 bg-white py-14 sm:py-16 lg:py-20"
          aria-labelledby="actualites-home-title"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 border-b border-stone-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
              <ScrollReveal variant="up" className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-stone-500">
                  {t.home.actualitesBlock.kicker}
                </p>
                <h2
                  id="actualites-home-title"
                  className="mt-2 text-2xl font-semibold tracking-tight text-brand-navy text-balance sm:text-3xl"
                >
                  {t.home.actualitesBlock.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-brand-slate text-pretty sm:text-base">
                  {t.home.actualitesBlock.lead}
                </p>
              </ScrollReveal>
              <ScrollReveal variant="up" delayMs={80} className="shrink-0">
                <Link
                  href={`/${locale}/actualites`}
                  className="inline-flex min-h-10 w-full items-center justify-center rounded-md border border-stone-300 bg-white px-5 text-sm font-medium text-brand-navy transition hover:border-stone-400 hover:bg-stone-50 sm:w-auto"
                >
                  {t.home.actualitesBlock.viewAllCta}
                </Link>
              </ScrollReveal>
            </div>

            <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-5">
              {homeEvents.map((ev, i) => (
                <li key={ev.slug} className="min-h-0">
                  <ScrollReveal variant="up" delayMs={60 + i * 60}>
                    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-stone-200 bg-white transition hover:border-stone-300">
                      <Link
                        href={`/${locale}/evenements/${ev.slug}`}
                        className="relative aspect-[5/3] w-full shrink-0 overflow-hidden bg-stone-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
                      >
                        <Image
                          src={ev.imageSrc}
                          alt={ev.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover object-center transition duration-300 hover:scale-[1.02]"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col p-4 sm:p-5">
                        <h3 className="text-base font-semibold leading-snug text-brand-navy">
                          <Link href={`/${locale}/evenements/${ev.slug}`} className="hover:underline">
                            {ev.title}
                          </Link>
                        </h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-slate text-pretty line-clamp-3">
                          {ev.excerpt}
                        </p>
                        <Link
                          href={`/${locale}/evenements/${ev.slug}`}
                          className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand-navy"
                        >
                          {t.home.actualitesBlock.detailCta}
                          <span aria-hidden className="text-stone-400">
                            →
                          </span>
                        </Link>
                      </div>
                    </article>
                  </ScrollReveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </main>
  );
}
