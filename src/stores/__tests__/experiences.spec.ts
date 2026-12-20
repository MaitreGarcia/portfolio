import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useExperiencesStore } from '../experiences'
import { setLocale } from '@/i18n'
import experiencesFr from '@/assets/experiences.json'
import experiencesEn from '@/assets/nls/experiences_en.json'

describe('useExperiencesStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    setLocale('fr')
  })

  it('loads experiences for the active locale', () => {
    const store = useExperiencesStore()

    expect(store.experiences).toEqual(experiencesFr)
    expect(store.experiences.length).toBeGreaterThan(0)

    setLocale('en')
    expect(store.experiences).toEqual(experiencesEn)
    expect(store.experiences).toHaveLength(experiencesFr.length)
  })
})
