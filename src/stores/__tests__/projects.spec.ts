import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useProjectsStore } from '../projects'
import { setLocale } from '@/i18n'
import projectsFr from '@/assets/projects.json'
import projectsEn from '@/assets/nls/projects_en.json'

describe('useProjectsStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    setLocale('fr')
  })

  it('loads projects for the active locale', () => {
    const store = useProjectsStore()

    expect(store.projects).toEqual(projectsFr)
    expect(store.projects.length).toBeGreaterThan(0)

    setLocale('en')
    expect(store.projects).toEqual(projectsEn)
    expect(store.projects).toHaveLength(projectsFr.length)
  })
})
