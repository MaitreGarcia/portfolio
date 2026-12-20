import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useSkillsStore } from '../skills'
import skillsData from '@/assets/skills.json'

describe('useSkillsStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('loads skills from JSON data', () => {
    const store = useSkillsStore()

    expect(store.skills).toEqual(skillsData)
    expect(store.skills.length).toBeGreaterThan(0)
  })

  it('groups skills by category in skillsByCategory', () => {
    const store = useSkillsStore()
    const grouped = store.skillsByCategory

    expect(Object.keys(grouped)).toEqual([
      'JavaScript',
      'Web',
      'Microsoft',
      'Outils',
      'Testing',
      'Langues',
    ])

    const totalGrouped = Object.values(grouped).reduce((sum, list) => sum + list.length, 0)
    expect(totalGrouped).toBe(store.skills.length)
    expect(grouped.Testing.map((skill) => skill.title)).toEqual([
      'Cypress',
      'Vitest',
      'Page Objects',
    ])
  })

  it('recomputes skillsByCategory when skills state changes', () => {
    const store = useSkillsStore()

    store.skills = [
      { title: 'Rust', level: 1, category: 'Systems' },
      { title: 'Go', level: 2, category: 'Systems' },
      { title: 'SQL', level: 2, category: 'Data' },
    ]

    expect(store.skillsByCategory).toEqual({
      Systems: [
        { title: 'Rust', level: 1, category: 'Systems' },
        { title: 'Go', level: 2, category: 'Systems' },
      ],
      Data: [{ title: 'SQL', level: 2, category: 'Data' }],
    })
  })

  it('returns an empty object when skills is empty', () => {
    const store = useSkillsStore()
    store.skills = []

    expect(store.skillsByCategory).toEqual({})
  })
})
