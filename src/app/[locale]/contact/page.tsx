import type { ReactNode, SVGProps } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { isLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { pageMetadata } from "@/lib/metadata";
import { site, whatsappHref } from "@/lib/site";

const OSM_EMBED =
  "https://www.openstreetmap.org/export/embed.html?bbox=-1.555%2C12.345%2C-1.485%2C12.398&layer=mapnik&marker=12.3714%2C-1.5197";
const OSM_LINK =
  "https://www.openstreetmap.org/?mlat=12.3714&mlon=-1.5197#map=14/12.3714/-1.5197";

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
    path: "contact",
    title: { fr: t.contact.title, en: t.contact.title },
    description: { fr: t.contact.intro, en: t.contact.intro },
  });
}

function IconWrap({ children }: { children: ReactNode }) {
  return (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-gold/15 text-brand-gold">
      {children}
    </span>
  );
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const t = getMessages(locale);
  const telHref = `tel:${site.phone.replace(/\s/g, "")}`;
  const mailHref = `mailto:${site.email}`;

  const waText =
    locale === "fr"
      ? "Bonjour NAS AFRIQUE LTD, je souhaite échanger au sujet d'un projet minier."
      : "Hello NAS AFRIQUE LTD, I would like to discuss a mining project.";
  const waLink = `${whatsappHref()}?text=${encodeURIComponent(waText)}`;

  return (
    <main id="contenu-principal" className="flex-1 bg-stone-100">
      <section
        className="relative overflow-hidden bg-brand-navy pb-20 pt-14 text-white sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24"
        aria-labelledby="contact-hero-heading"
      >
        <div
          className="pointer-events-none absolute -right-24 top-0 size-[28rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12),transparent_65%)] sm:size-[36rem]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -left-32 bottom-0 size-[22rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1),transparent_70%)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold-light/95">{site.name}</p>
          <h1
            id="contact-hero-heading"
            className="mt-5 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]"
          >
            <span className="text-white">{t.contact.heroLine1}</span>
            <br />
            <span className="bg-gradient-to-r from-brand-gold via-amber-200 to-brand-gold-light bg-clip-text text-transparent">
              {t.contact.heroLine2}
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-300 text-pretty sm:text-xl">
            {t.contact.heroLead}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={telHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
            >
              <PhoneIcon className="size-4" aria-hidden />
              {t.contact.ctaCall}
            </a>
            <a
              href={mailHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
            >
              <MailIcon className="size-4" aria-hidden />
              {t.contact.ctaEmail}
            </a>
            <Link
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 text-sm font-semibold text-white shadow-lg transition hover:brightness-95"
            >
              <span className="size-2 rounded-full bg-white/90" aria-hidden />
              {t.contact.whatsappCta}
            </Link>
          </div>
        </div>
      </section>

      <div className="relative z-[1] mx-auto max-w-6xl px-4 pb-16 pt-0 sm:px-6 sm:pb-24 lg:-mt-14 lg:px-8 lg:pb-28">
        <div className="rounded-3xl border border-stone-200/80 bg-white p-6 shadow-[0_24px_80px_-24px_rgba(15,23,42,0.18)] sm:p-10 lg:grid lg:grid-cols-12 lg:gap-12 lg:p-12">
          <div className="lg:col-span-5">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">{t.contact.direct}</h2>
            <ul className="mt-8 space-y-4" role="list">
              <li>
                <article className="flex gap-4 rounded-2xl border border-stone-100 bg-stone-50/90 p-5 transition hover:border-brand-gold/25 hover:shadow-sm">
                  <IconWrap>
                    <MapPin className="size-5" aria-hidden />
                  </IconWrap>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-brand-navy">{t.contact.addressLabel}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-brand-slate text-pretty">{site.address}</p>
                  </div>
                </article>
              </li>
              <li>
                <article className="flex gap-4 rounded-2xl border border-stone-100 bg-stone-50/90 p-5 transition hover:border-brand-gold/25 hover:shadow-sm">
                  <IconWrap>
                    <PhoneIcon className="size-5" aria-hidden />
                  </IconWrap>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-brand-navy">{t.contact.phoneLabel}</h3>
                    <a
                      href={telHref}
                      className="mt-1.5 inline-block text-sm font-medium text-brand-accent underline-offset-4 hover:underline"
                    >
                      {site.phone}
                    </a>
                  </div>
                </article>
              </li>
              <li>
                <article className="flex gap-4 rounded-2xl border border-stone-100 bg-stone-50/90 p-5 transition hover:border-brand-gold/25 hover:shadow-sm">
                  <IconWrap>
                    <MailIcon className="size-5" aria-hidden />
                  </IconWrap>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-brand-navy">{t.contact.emailLabel}</h3>
                    <a
                      href={mailHref}
                      className="mt-1.5 inline-block break-all text-sm font-medium text-brand-accent underline-offset-4 hover:underline"
                    >
                      {site.email}
                    </a>
                  </div>
                </article>
              </li>
              <li>
                <article className="flex gap-4 rounded-2xl border border-stone-100 bg-stone-50/90 p-5 transition hover:border-brand-gold/25 hover:shadow-sm">
                  <IconWrap>
                    <ClockIcon className="size-5" aria-hidden />
                  </IconWrap>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-brand-navy">{t.contact.hoursLabel}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-brand-slate text-pretty">{t.contact.hoursBody}</p>
                  </div>
                </article>
              </li>
            </ul>

            <div className="mt-6">
              <h3 className="text-sm font-semibold text-brand-navy">{t.contact.mapTitle}</h3>
              <div className="mt-3 overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-inner">
                <iframe
                  title={t.contact.mapTitle}
                  src={OSM_EMBED}
                  className="aspect-[16/10] min-h-[220px] w-full border-0 grayscale-[0.15] sm:min-h-[260px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-brand-slate">
                <p className="text-pretty">{site.address}</p>
                <a
                  href={OSM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-semibold text-brand-accent underline-offset-4 hover:underline"
                >
                  {t.contact.mapOpen}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-stone-100 pt-12 lg:col-span-7 lg:mt-0 lg:border-t-0 lg:border-l lg:pl-12 lg:pt-0">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">{t.contact.formSectionKicker}</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-brand-navy text-balance sm:text-3xl">
              {t.contact.formTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-slate text-pretty">{t.contact.formLead}</p>

            <div className="mt-8">
              <ContactForm locale={locale} form={t.contact.form} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function MapPin({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function PhoneIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  );
}

function MailIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

function ClockIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
    </svg>
  );
}
