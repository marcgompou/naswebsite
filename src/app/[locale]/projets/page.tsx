import { notFound } from "next/navigation";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollReveal } from "@/components/ScrollReveal";
import { homeSpotlightImages } from "@/lib/illustrations";
import { isLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import Image from "next/image";

const projectVisuals = [homeSpotlightImages.about, homeSpotlightImages.exploration] as const;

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
    path: "projets",
    title: { fr: t.projects.title, en: t.projects.title },
    description: { fr: t.projects.intro, en: t.projects.intro },
  });
}

export default async function ProjectsPage({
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
        title={t.projects.title}
        description={t.projects.intro}
        imageAlt={locale === "fr" ? "Bandeau projets NAS AFRIQUE LTD" : "NAS AFRIQUE LTD projects banner"}
      />
      <section className="border-t border-stone-100 bg-stone-50/90 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ul className="grid gap-8 md:grid-cols-2">
            {t.projects.samples.map((p, i) => (
              <li key={p.name}>
                <ScrollReveal variant="up" delayMs={i * 100}>
                  <article className="flex min-h-full flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm transition hover:border-brand-accent/35 hover:shadow-md">
                    <div className="relative aspect-[21/9] w-full overflow-hidden bg-stone-200">
                      <Image
                        src={projectVisuals[i % projectVisuals.length]!}
                        alt={p.name}
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/55 via-transparent to-transparent" aria-hidden />
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">{t.projects.placeholder}</span>
                      <h2 className="mt-3 text-xl font-semibold tracking-tight text-brand-navy">{p.name}</h2>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-slate text-pretty">{p.text}</p>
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
