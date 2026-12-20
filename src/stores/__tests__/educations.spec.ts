import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useEducationsStore } from '../educations'
import { setLocale } from '@/i18n'
import educationFr from '@/assets/education.json'
import educationEn from '@/assets/nls/education_en.json'

describe('useEducationsStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    setLocale('fr')
  })

  it('loads educations for the active locale', () => {
    const store = useEducationsStore()

    expect(store.educations).toEqual(educationFr)
    expect(store.educations.length).toBeGreaterThan(0)

    setLocale('en')
    expect(store.educations).toEqual(educationEn)
    expect(store.educations).toHaveLength(educationFr.length)
  })
})
