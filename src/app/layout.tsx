import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { brandAssets } from "@/lib/branding";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";
import { description, getMessages } from "@/lib/messages";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: `${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: description(defaultLocale),
  keywords: [
    "exploration minière",
    "Burkina Faso",
    "mines",
    "NAS AFRIQUE",
    "mineral exploration",
    "mining assets",
  ],
  icons: {
    icon: [{ url: brandAssets.icon, type: "image/png" }],
    apple: [{ url: brandAssets.icon, sizes: "180x180", type: "image/png" }],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const h = await headers();
  const raw = h.get("x-locale");
  const locale: Locale = raw && isLocale(raw) ? raw : defaultLocale;
  const t = getMessages(locale);

  return (
    <html lang={locale} className="scroll-smooth">
      <body className="min-h-dvh flex flex-col antialiased">
        <a
          href="#contenu-principal"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand-gold focus:px-4 focus:py-2 focus:text-sm focus:text-white focus:shadow-lg"
        >
          {t.skipToContent}
        </a>
        {children}
      </body>
    </html>
  );
}
