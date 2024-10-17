import { NextRequest, NextResponse } from 'next/server';
import Negotiator from 'negotiator';
import { match } from '@formatjs/intl-localematcher';

let locales = ['es', 'en'];
export let defaultLocale = 'es';

function getLocale(request: NextRequest) {
  const { pathname } = request.nextUrl;
  let headers = { 'accept-language': request.headers.get('accept-language') || 'en-US,en;q=0.5' };
  let languages = new Negotiator({
    headers,
  }).languages();
  const u = pathname.length >= 2 ? pathname[1] : 'e';
  const d = pathname.length >= 3 ? pathname[2] : 'n';
  const split = u + d;
  const matchDefaultLocale = match(languages, locales, defaultLocale);
  const locale = locales.includes(split) ? split : matchDefaultLocale;
  return locale;
}

function intlMiddleware(request: NextRequest) {
  const secureToken = request.cookies.get('_Secure-mart-auth.session.token');
  const token = request.cookies.get('mart-auth.session-token');
  const locale = getLocale(request);
  const { pathname } = request.nextUrl;
  const callback = request.url;

  if (request.nextUrl.pathname === `/`) {
    request.nextUrl.pathname = `/${locale}`;
    return NextResponse.redirect(request.nextUrl);
  }

  const allowedPaths = [
    `/${locale}`,
    `/${locale}/pricing`,
    `/${locale}/terms`,
    `/${locale}/home`,
    `/${locale}/privacy`,
  ];

  if (allowedPaths.includes(request.nextUrl.pathname)) {
    return;
  }
  if (!secureToken?.value || !token?.value) {
    const query = `?callback=${encodeURIComponent(callback)}`;
    let urlLocal = `http://localhost:3000/${locale}/login${query}`;
    let urlProduction = `https://accounts.mart.lat/${locale}/login${query}`;
    return NextResponse.redirect(process.env.DEVELOMENT === 'true' ? urlLocal : urlProduction);
  }

  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  );

  if (pathnameHasLocale) return;

  request.nextUrl.pathname = `/${locale}`;
  return NextResponse.redirect(request.nextUrl);
}

export default function middleware(req: NextRequest) {
  const excludePattern = '^(/(' + locales.join('|') + '))?/admin/?.*?$';
  const publicPathnameRegex = RegExp(excludePattern, 'i');
  const isPublicPage = !publicPathnameRegex.test(req.nextUrl.pathname);

  if (isPublicPage) {
    return intlMiddleware(req);
  }
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)', '/es', '/en'],
};
