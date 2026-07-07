import Link from "next/link";
import type { SVGProps } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import type { Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { site, sitePublicUrl, whatsappHref } from "@/lib/site";

const FOOTER_BG = "/asset/basdepage.jpg" as const;

const linkClass =
  "text-sm font-medium text-stone-100 transition hover:text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.75)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80";

const headingClass =
  "text-[11px] font-semibold uppercase tracking-widest text-stone-200 [text-shadow:0_1px_2px_rgba(0,0,0,0.8)]";

export function Footer({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const base = `/${locale}`;
  const waText =
    locale === "fr"
      ? "Bonjour NAS AFRIQUE LTD, je souhaite échanger au sujet d'un projet minier."
      : "Hello NAS AFRIQUE LTD, I would like to discuss a mining project.";
  const waLink = `${whatsappHref()}?text=${encodeURIComponent(waText)}`;

  const usefulLinks = [
    { href: `${base}`, label: t.footer.link.presentation },
    { href: `${base}/a-propos`, label: t.nav.about },
    { href: `${base}/actualites`, label: t.nav.news },
    { href: `${base}/contact`, label: t.nav.cta },
  ] as const;

  const morePageLinks = [
    { href: `${base}/services`, label: t.nav.services },
    { href: `${base}/projets`, label: t.nav.projects },
  ] as const;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: sitePublicUrl,
    email: site.email,
    telephone: site.phone.replace(/\s/g, " "),
    description: site.activity,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.split(",")[0]?.trim() ?? site.address,
      addressCountry: "BF",
    },
  };

  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 text-stone-100">
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${FOOTER_BG}')` }}
        />
        {/* Navy : lisibilité globale ; vignette bas : copyright & zones chargées */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/40 via-brand-navy/52 to-brand-navy/68" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:col-span-4">
            <Link
              href={`${base}`}
              className="inline-block rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80"
            >
              <BrandLogo heightClass="h-9" widthClass="w-[148px]" className="brightness-110" />
            </Link>
            <p className="mt-2 text-[11px] font-medium uppercase tracking-wider text-stone-200 [text-shadow:0_1px_2px_rgba(0,0,0,0.75)]">
              {site.activity}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-snug text-stone-100 text-pretty [text-shadow:0_1px_3px_rgba(0,0,0,0.8)]">
              {t.footer.tagline}
            </p>
            <p className="mt-3 text-xs text-stone-200 [text-shadow:0_1px_2px_rgba(0,0,0,0.7)]">{site.zones.join(" · ")}</p>

            <address className="mt-6 space-y-2.5 text-sm not-italic leading-snug text-stone-100">
              <p className="flex gap-2.5">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-stone-300" aria-hidden />
                <span className="text-pretty [text-shadow:0_1px_2px_rgba(0,0,0,0.75)]">{site.address}</span>
              </p>
              <p className="flex gap-2.5">
                <PhoneIcon className="mt-0.5 size-3.5 shrink-0 text-stone-300" aria-hidden />
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={linkClass}>
                  {site.phone}
                </a>
              </p>
              <p className="flex gap-2.5">
                <MailIcon className="mt-0.5 size-3.5 shrink-0 text-stone-300" aria-hidden />
                <a href={`mailto:${site.email}`} className={linkClass}>
                  {site.email}
                </a>
              </p>
            </address>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href={`${base}/contact`}
                className="inline-flex min-h-9 items-center justify-center rounded-md bg-white px-4 text-xs font-semibold text-brand-navy transition hover:bg-stone-100"
              >
                {t.footer.ctaWriteUs}
              </Link>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center justify-center rounded-md border border-white/20 px-4 text-xs font-semibold text-white transition hover:border-white/35 hover:bg-white/5"
              >
                {t.footer.ctaWhatsApp}
              </a>
            </div>
          </div>

          <nav className="lg:col-span-2" aria-labelledby="footer-useful-heading">
            <h2 id="footer-useful-heading" className={headingClass}>
              {t.footer.usefulLinksColumn}
            </h2>
            <ul className="mt-3 space-y-1.5">
              {usefulLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-2" aria-labelledby="footer-more-heading">
            <h2 id="footer-more-heading" className={headingClass}>
              {t.footer.morePagesColumn}
            </h2>
            <ul className="mt-3 space-y-1.5">
              {morePageLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className={headingClass}>{t.footer.hoursTitle}</h2>
            <ul className="mt-3 list-none space-y-1.5 text-sm leading-snug text-stone-100 text-pretty [text-shadow:0_1px_2px_rgba(0,0,0,0.75)]">
              <li>{t.footer.hoursBody}</li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className={headingClass}>{t.footer.newsletterTitle}</h2>
            <p className="mt-3 text-sm leading-snug text-stone-100 text-pretty [text-shadow:0_1px_2px_rgba(0,0,0,0.75)]">{t.footer.newsletterLead}</p>
            <Link
              href={`${base}/contact`}
              className="mt-4 inline-flex min-h-9 items-center justify-center rounded-md border border-white/25 bg-white/5 px-4 text-xs font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
            >
              {t.footer.newsletterCta}
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-stone-200 sm:flex-row sm:items-center sm:justify-between sm:gap-4 [text-shadow:0_1px_2px_rgba(0,0,0,0.85)]">
          <p className="text-pretty">
            © {new Date().getFullYear()} <span className="font-medium text-white">{site.name}</span>. {t.footer.rights}
          </p>
          <p className="text-pretty text-stone-200 sm:max-w-xs sm:text-right">{t.footer.credit}</p>
        </div>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </footer>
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
