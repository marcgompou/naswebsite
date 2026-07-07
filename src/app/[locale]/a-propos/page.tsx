import { notFound } from "next/navigation";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollReveal } from "@/components/ScrollReveal";
import { isLocale } from "@/lib/i18n";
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
    path: "a-propos",
    title: { fr: "À propos", en: "About" },
    description: { fr: t.about.intro, en: t.about.intro },
  });
}

export default async function AboutPage({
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
        title={t.about.title}
        imageAlt={locale === "fr" ? "Bandeau NAS AFRIQUE LTD — à propos" : "NAS AFRIQUE LTD banner — about"}
      />
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_minmax(0,320px)] lg:gap-14 lg:px-8">
          <ScrollReveal variant="up">
            <div>
              <p className="text-xl font-medium leading-relaxed text-brand-navy text-pretty sm:text-2xl sm:leading-snug">
                {t.about.intro}
              </p>
              <p className="mt-8 text-base leading-relaxed text-brand-slate text-pretty sm:text-lg">{t.about.b2b}</p>
            </div>
          </ScrollReveal>
          <ScrollReveal variant="right" delayMs={120}>
            <aside className="rounded-2xl border border-brand-gold/25 bg-gradient-to-br from-red-50/90 to-stone-50/80 p-6 shadow-md sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-brand-gold">{site.name}</p>
              <p className="mt-4 text-sm leading-relaxed text-brand-navy text-pretty">{t.about.contentNote}</p>
            </aside>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
