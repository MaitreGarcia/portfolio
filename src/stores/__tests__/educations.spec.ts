import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useEducationsStore } from '../educations'
import educationData from '@/assets/education.json'

describe('useEducationsStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('loads educations from JSON data', () => {
    const store = useEducationsStore()

    expect(store.educations).toEqual(educationData)
    expect(store.educations.length).toBeGreaterThan(0)
    for (const education of store.educations) {
      expect(education.title).toBeTruthy()
      expect(education.school).toBeTruthy()
      expect(typeof education.graduated_year).toBe('number')
    }
  })
})
