import i18next, { type i18n } from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en/translation.json'
import vi from './locales/vi/translation.json'
import type { Lang } from './seo/lang'

export const resources = {
  en: { translation: en },
  vi: { translation: vi },
} as const

/**
 * A ready-to-use i18next instance for one language. It initialises synchronously and never touches
 * browser storage, so the same code runs in the browser and during prerendering. The URL decides the
 * language: English at `/`, Vietnamese under `/vi`.
 */
export function createI18n(lang: Lang): i18n {
  const instance = i18next.createInstance()
  instance.use(initReactI18next).init({
    resources,
    lng: lang,
    fallbackLng: 'en',
    initAsync: false,
    interpolation: { escapeValue: false },
  })
  return instance
}
