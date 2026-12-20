import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import MyProjects from '../MyProjects.vue'
import SubTitle from '../SubTitle.vue'
import SubHeader from '../SubHeader.vue'
import { useProjectsStore } from '@/stores/projects'
import { i18n, setLocale } from '@/i18n'

describe('MyProjects', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    setLocale('fr')
  })

  it('renders project cards with image, title, description, and features', () => {
    const store = useProjectsStore()
    store.projects = [
      {
        id: 'proj-1',
        title: 'Portfolio App',
        image: 'https://example.com/portfolio.webp',
        url: 'https://example.com/portfolio',
        description: 'Personal portfolio site',
        tags: ['Vue 3', 'Tailwind'],
        features: ['Vue 3', 'Vitest'],
      },
      {
        id: 'proj-2',
        title: 'CLI Tool',
        url: 'https://example.com/cli',
        description: 'Command line utility',
        features: ['Fast'],
      },
    ]

    const wrapper = mount(MyProjects, {
      global: {
        plugins: [i18n],
        components: { SubTitle, SubHeader },
      },
    })

    expect(wrapper.text()).toContain('Projets')

    const cards = wrapper.findAll('a')
    expect(cards).toHaveLength(2)
    expect(cards[0].attributes('id')).toBe('proj-1')
    expect(cards[0].attributes('href')).toBe('https://example.com/portfolio')
    expect(cards[0].find('img').attributes('src')).toBe('https://example.com/portfolio.webp')
    expect(cards[0].text()).toContain('Portfolio App')
    expect(cards[0].text()).toContain('Personal portfolio site')
    expect(cards[0].text()).toContain('Tailwind')
    expect(cards[0].text()).toContain('Vitest')

    expect(cards[1].find('img').exists()).toBe(false)
    expect(cards[1].text()).toContain('CLI Tool')
  })
})
