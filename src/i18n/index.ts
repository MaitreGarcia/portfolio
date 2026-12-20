import { createI18n } from 'vue-i18n'
import fr from '@/assets/nls/portfolio_fr.json'
import en from '@/assets/nls/portfolio_en.json'

export const SUPPORTED_LOCALES = ['fr', 'en'] as const
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number]

export const LOCALE_STORAGE_KEY = 'portfolio-locale'

export function isSupportedLocale(value: string | null | undefined): value is SupportedLocale {
  return value === 'fr' || value === 'en'
}

export function detectInitialLocale(): SupportedLocale {
  if (typeof window !== 'undefined') {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    if (isSupportedLocale(saved)) {
      return saved
    }

    const browserLang = window.navigator.language?.slice(0, 2).toLowerCase()
    if (isSupportedLocale(browserLang)) {
      return browserLang
    }
  }

  return 'fr'
}

export function createAppI18n(initialLocale: SupportedLocale = detectInitialLocale()) {
  return createI18n({
    legacy: false,
    locale: initialLocale,
    fallbackLocale: 'fr',
    messages: {
      fr,
      en,
    },
  })
}

export const i18n = createAppI18n()

export function setLocale(locale: SupportedLocale) {
  i18n.global.locale.value = locale

  if (typeof window !== 'undefined') {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  }

  if (typeof document !== 'undefined') {
    document.documentElement.lang = locale
  }
}

export function toggleLocale(): SupportedLocale {
  const next: SupportedLocale = i18n.global.locale.value === 'fr' ? 'en' : 'fr'
  setLocale(next)
  return next
}
