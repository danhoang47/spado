export const i18nConfig = {
    locales: ['en', 'vi'],
    defaultLocale: 'en',
    prefixDefault: false // If true, /en/about; if false, /about (for default)
}

export type Locale = (typeof i18nConfig.locales)[number]
