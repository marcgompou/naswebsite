import { notFound } from "next/navigation";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollReveal } from "@/components/ScrollReveal";
import { homeSpotlightImages } from "@/lib/illustrations";
import { isLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import Image from "next/image";

const serviceThumbs = [
  homeSpotlightImages.exploration,
  homeSpotlightImages.people,
  homeSpotlightImages.about,
  homeSpotlightImages.exploration,
] as const;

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
    path: "services",
    title: { fr: t.services.title, en: t.services.title },
    description: { fr: t.services.intro, en: t.services.intro },
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const t = getMessages(locale);

  return (
    <main id="contenu-principal" className="flex-1 bg-white">
      <PageBanner
        eyebrow={site.name}
        title={t.services.title}
        description={t.services.intro}
        imageAlt={locale === "fr" ? "Bandeau expertises NAS AFRIQUE LTD" : "NAS AFRIQUE LTD expertise banner"}
      />
      <section className="border-t border-stone-100 bg-stone-50/80 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ul className="grid gap-6 sm:grid-cols-2 lg:gap-8">
            {t.services.items.map((s, i) => (
              <li key={s.title}>
                <ScrollReveal variant="up" delayMs={i * 90}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-accent/30 hover:shadow-lg">
                    <div className="relative aspect-[16/9] overflow-hidden bg-stone-200">
                      <Image
                        src={serviceThumbs[i % serviceThumbs.length]!}
                        alt={s.title}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-[1.04]"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/50 to-transparent opacity-80 transition group-hover:opacity-90" aria-hidden />
                      <span className="absolute left-4 top-4 inline-flex rounded-md bg-white/95 px-2.5 py-1 text-xs font-bold tabular-nums text-brand-gold shadow-sm">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <h2 className="text-xl font-semibold tracking-tight text-brand-navy">{s.title}</h2>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-slate text-pretty">{s.text}</p>
                      <div className="mt-5 h-0.5 w-0 bg-gradient-to-r from-brand-gold to-brand-accent transition-all duration-500 group-hover:w-full" aria-hidden />
                    </div>
                  </article>
                </ScrollReveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
