import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  LOCALE_STORAGE_KEY,
  detectInitialLocale,
  i18n,
  isSupportedLocale,
  setLocale,
  toggleLocale,
} from '../index'

describe('i18n module', () => {
  beforeEach(() => {
    window.localStorage.clear()
    setLocale('fr')
    window.localStorage.clear()
  })

  it('validates supported locales', () => {
    expect(isSupportedLocale('fr')).toBe(true)
    expect(isSupportedLocale('en')).toBe(true)
    expect(isSupportedLocale('es')).toBe(false)
    expect(isSupportedLocale(null)).toBe(false)
    expect(isSupportedLocale(undefined)).toBe(false)
  })

  it('detects saved locale from localStorage first', () => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, 'en')
    expect(detectInitialLocale()).toBe('en')
  })

  it('falls back to navigator.language when nothing is saved', () => {
    const langSpy = vi.spyOn(window.navigator, 'language', 'get').mockReturnValue('en-US')
    expect(detectInitialLocale()).toBe('en')
    langSpy.mockRestore()
  })

  it('falls back to fr when navigator.language is unsupported', () => {
    const langSpy = vi.spyOn(window.navigator, 'language', 'get').mockReturnValue('de-DE')
    expect(detectInitialLocale()).toBe('fr')
    langSpy.mockRestore()
  })

  it('updates locale, localStorage, and document lang with setLocale', () => {
    setLocale('en')

    expect(i18n.global.locale.value).toBe('en')
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('en')
    expect(document.documentElement.lang).toBe('en')
  })

  it('toggles between fr and en with toggleLocale', () => {
    setLocale('fr')
    expect(toggleLocale()).toBe('en')
    expect(i18n.global.locale.value).toBe('en')

    expect(toggleLocale()).toBe('fr')
    expect(i18n.global.locale.value).toBe('fr')
  })
})
