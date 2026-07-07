import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, type Locale } from "@/lib/i18n";

function isStaticPath(pathname: string) {
  if (pathname.startsWith("/_next")) return true;
  if (pathname.startsWith("/api")) return true;
  if (pathname === "/favicon.ico") return true;
  if (/\.[^/]+$/.test(pathname)) return true;
  return false;
}

function getLocaleFromPath(pathname: string): Locale | null {
  const seg = pathname.split("/").filter(Boolean)[0];
  if (seg === "fr" || seg === "en") return seg;
  return null;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isStaticPath(pathname)) {
    return NextResponse.next();
  }

  if (pathname === "/") {
    return NextResponse.redirect(new URL(`/${defaultLocale}`, request.url));
  }

  const locale = getLocaleFromPath(pathname);
  if (locale) {
    const res = NextResponse.next();
    res.headers.set("x-locale", locale);
    return res;
  }

  return NextResponse.redirect(new URL(`/${defaultLocale}${pathname}`, request.url));
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
