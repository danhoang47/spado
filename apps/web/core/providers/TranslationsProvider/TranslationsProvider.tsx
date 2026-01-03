'use client'

import initTranslations from '@/lib/shared/i18n/i18n'
import { createInstance, Resource } from 'i18next'
import { PropsWithChildren, useMemo } from 'react'
import { I18nextProvider } from 'react-i18next'

type Props = PropsWithChildren<{
    locale: string
    namespaces: string[]
    resources: Resource
}>

export default function TranslationsProvider({
    children,
    locale,
    namespaces,
    resources
}: Props) {
    const i18n = useMemo(() => {
        const i18nInstance = createInstance()
        initTranslations(locale, namespaces, i18nInstance, resources)
        return i18nInstance
    }, [locale, namespaces, resources])

    return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
}
