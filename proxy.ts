import createIntlMiddleware from 'next-intl/middleware'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { routing } from './i18n/routing'
import { englishOnlyPath } from './i18n/english-only'

const intlMiddleware = createIntlMiddleware(routing)

// English-only pages (blog posts, privacy, terms, cookies): their /ar/ URLs redirect to
// the English URL (next.config.js). Locale detection would send Arabic visitors back to
// /ar/..., causing a loop; the locale cookie and hreflang Link header are off as well.
const englishOnlyIntlMiddleware = createIntlMiddleware({
  ...routing,
  localeDetection: false,
  localeCookie: false,
  alternateLinks: false,
})

const serviceRedirects: Record<string, string> = {
  '/web-design': '/services/web-design',
  '/website-development': '/services/website-development',
  '/hosting': '/services/hosting',
  '/mobile-apps': '/services/mobile-apps',
  '/mobile-app': '/services/mobile-apps',
  '/erp': '/services/erp',
  '/crm': '/services/crm',
  '/cybersecurity': '/services/cybersecurity',
  '/ecommerce': '/services/ecommerce',
  '/custom-systems': '/services/custom-systems',
  '/maintenance': '/services/maintenance',
  '/branding': '/services/branding',
  '/ui-ux': '/services/ui-ux',
}

// Retired pages with no equivalent service: 410 Gone (EN and /ar), no redirect.
const gonePaths = new Set([
  '/services/monitoring-evaluation',
  '/services/proposal-writing',
  '/monitoring-evaluation',
  '/proposal-writing',
])

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (gonePaths.has(pathname.replace(/^\/(en|ar)(?=\/|$)/, ''))) {
    return new NextResponse('410 Gone', {
      status: 410,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  }

  // Legacy service URL redirects (strip locale prefix first for matching)
  const strippedPath = pathname.replace(/^\/(en|ar)/, '') || '/'
  const redirectTarget = serviceRedirects[strippedPath]
  if (redirectTarget) {
    const locale = pathname.startsWith('/ar') ? '/ar' : ''
    const redirectUrl = new URL(`${locale}${redirectTarget}`, request.url)
    return NextResponse.redirect(redirectUrl, 301)
  }

  if (englishOnlyPath.test(pathname)) {
    return englishOnlyIntlMiddleware(request)
  }

  // Locale detection and routing via next-intl
  return intlMiddleware(request)
}

export const config = {
  matcher: [
    '/((?!_next|_vercel|api|.*\\..*).*)',
  ],
}
