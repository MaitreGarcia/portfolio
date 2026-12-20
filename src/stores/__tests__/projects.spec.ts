import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useProjectsStore } from '../projects'
import projectsData from '@/assets/projects.json'

describe('useProjectsStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('loads projects from JSON data', () => {
    const store = useProjectsStore()

    expect(store.projects).toEqual(projectsData)
    expect(store.projects.length).toBeGreaterThan(0)
    for (const project of store.projects) {
      expect(project.title).toBeTruthy()
      expect(project.url).toMatch(/^https?:\/\//)
      expect(project.description).toBeTruthy()
      expect(Array.isArray(project.features)).toBe(true)
    }
  })
})
