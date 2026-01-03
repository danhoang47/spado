import { match as matchLocale } from '@formatjs/intl-localematcher'
import Negotiator from 'negotiator'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { i18nConfig } from './i18nConfig'

function getLocale(request: NextRequest): string {
    // 1. Check cookies (optional)
    // 2. Check headers
    const negotiatorHeaders: Record<string, string> = {}
    request.headers.forEach((value, key) => (negotiatorHeaders[key] = value))

    const locales: string[] = i18nConfig.locales
    const languages = new Negotiator({ headers: negotiatorHeaders }).languages()

    try {
        return matchLocale(languages, locales, i18nConfig.defaultLocale)
    } catch (_) {
        return i18nConfig.defaultLocale
    }
}

export function proxy(request: NextRequest) {
    const pathname = request.nextUrl.pathname

    // Check if there is any supported locale in the pathname
    const pathnameIsMissingLocale = i18nConfig.locales.every(
        (locale) =>
            !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
    )

    // Redirect if there is no locale
    if (pathnameIsMissingLocale) {
        const locale = getLocale(request)

        // Optional: if you want to hide the default locale (e.g. just /about instead of /en/about)
        // you can add logic here. For now, we always redirect to /[locale]/...
        return NextResponse.redirect(
            new URL(
                `/${locale}${pathname.startsWith('/') ? '' : '/'}${pathname}`,
                request.url
            )
        )
    }
}

export const config = {
    // Matcher ignoring `_next`, `api`, and static files
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)']
}
