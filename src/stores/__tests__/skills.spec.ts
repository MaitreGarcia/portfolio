import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useSkillsStore } from '../skills'
import { setLocale } from '@/i18n'
import skillsFr from '@/assets/skills.json'
import skillsEn from '@/assets/nls/skills_en.json'

describe('useSkillsStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    setLocale('fr')
  })

  it('loads French skills by default and switches to English when locale changes', () => {
    const store = useSkillsStore()

    expect(store.skills).toEqual(skillsFr)
    expect(Object.keys(store.skillsByCategory)).toEqual([
      'JavaScript',
      'Web',
      'Microsoft',
      'Outils',
      'Testing',
      'Langues',
    ])

    setLocale('en')
    expect(store.skills).toEqual(skillsEn)
    expect(Object.keys(store.skillsByCategory)).toEqual([
      'JavaScript',
      'Web',
      'Microsoft',
      'Tools',
      'Testing',
      'Languages',
    ])
  })

  it('groups all skills by category in skillsByCategory', () => {
    const store = useSkillsStore()
    const grouped = store.skillsByCategory

    const totalGrouped = Object.values(grouped).reduce((sum, list) => sum + list.length, 0)
    expect(totalGrouped).toBe(store.skills.length)
    expect(grouped.Testing.map((skill) => skill.title)).toEqual([
      'Cypress',
      'Vitest',
      'Page Objects',
      'SonarQube',
      'Unlighthouse',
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
