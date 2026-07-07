"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { otherLocale, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { site } from "@/lib/site";

const paths = {
  home: "",
  about: "/a-propos",
  services: "/services",
  projects: "/projets",
  news: "/actualites",
  contact: "/contact",
} as const;

export function Header({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const t = getMessages(locale);

  function href(path: string) {
    return `/${locale}${path}`;
  }

  function switchLocaleUrl(): string {
    const other = otherLocale(locale);
    if (!pathname) return `/${other}`;
    const stripped = pathname.replace(/^\/(fr|en)/, "") || "";
    return `/${other}${stripped}`;
  }

  const links = [
    { href: href(paths.home), label: t.nav.home },
    { href: href(paths.about), label: t.nav.about },
    { href: href(paths.services), label: t.nav.services },
    { href: href(paths.projects), label: t.nav.projects },
    { href: href(paths.news), label: t.nav.news },
  ] as const;

  function isActiveNav(itemHref: string): boolean {
    if (!pathname) return false;
    const home = `/${locale}`;
    if (itemHref === home) return pathname === home || pathname === `${home}/`;
    return pathname === itemHref || pathname.startsWith(`${itemHref}/`);
  }

  const desktopNavLink =
    "rounded-md border-b-2 px-2.5 py-2 text-sm font-medium transition-colors xl:px-3 border-transparent text-brand-slate hover:bg-stone-50 hover:text-brand-navy";
  const desktopNavLinkActive = "border-brand-gold text-brand-navy font-semibold";

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/90 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center gap-3 px-4 py-2 sm:min-h-[4.25rem] sm:gap-4 sm:px-6 lg:px-8">
        <Link
          href={href(paths.home)}
          className="flex min-w-0 shrink-0 items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <BrandLogo priority />
          <span className="sr-only">
            {site.name} — {site.activity}
          </span>
        </Link>

        <nav
          className="hidden flex-1 justify-center gap-0.5 lg:flex"
          aria-label={locale === "fr" ? "Navigation principale" : "Main navigation"}
        >
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${desktopNavLink} ${isActiveNav(item.href) ? desktopNavLinkActive : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={switchLocaleUrl()}
            className="rounded-md border border-stone-200 px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand-navy hover:border-brand-accent/40 hover:bg-stone-50 sm:text-sm"
            hrefLang={otherLocale(locale)}
            title={locale === "fr" ? "English" : "Français"}
          >
            {otherLocale(locale)}
          </Link>
          <Link
            href={href(paths.contact)}
            className="hidden rounded-md bg-brand-gold px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-brand-gold/90 lg:inline-flex lg:shrink-0"
          >
            {t.nav.cta}
          </Link>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md border border-stone-200 p-2 text-brand-navy hover:bg-stone-50 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            {open ? (
              <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div id="menu-mobile" className="border-t border-stone-200 bg-white px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Menu">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md border-l-4 px-3 py-2.5 text-sm font-medium transition-colors hover:bg-stone-50 ${
                  isActiveNav(item.href)
                    ? "border-brand-gold bg-stone-50 font-semibold text-brand-navy"
                    : "border-transparent text-brand-slate"
                }`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={href(paths.contact)}
              className="mt-2 rounded-md bg-brand-gold px-4 py-2.5 text-center text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              {t.nav.cta}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
