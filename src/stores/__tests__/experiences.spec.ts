import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useExperiencesStore } from '../experiences'
import experiencesData from '@/assets/experiences.json'

describe('useExperiencesStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('loads experiences from JSON data', () => {
    const store = useExperiencesStore()

    expect(store.experiences).toEqual(experiencesData)
    expect(store.experiences.length).toBeGreaterThan(0)
    for (const experience of store.experiences) {
      expect(experience.title).toBeTruthy()
      expect(Array.isArray(experience.tasks)).toBe(true)
      expect(experience.tasks.length).toBeGreaterThan(0)
    }
  })
})
