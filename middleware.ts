import { NextRequest, NextResponse } from "next/server";

// URL is the only source of truth for the locale (crawlable, shareable).
// English is unprefixed so existing URLs (/, /privacy-policy) never change.
export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const { pathname } = url;

  if (pathname === "/ar" || pathname.startsWith("/ar/")) {
    return NextResponse.next();
  }
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
