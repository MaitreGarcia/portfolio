import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import MyExperiences from '../MyExperiences.vue'
import SubTitle from '../SubTitle.vue'
import SubHeader from '../SubHeader.vue'
import { useExperiencesStore } from '@/stores/experiences'
import { i18n, setLocale } from '@/i18n'

describe('MyExperiences', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    setLocale('fr')
  })

  it('renders experiences with dates, companies, descriptions, tasks, and project links', () => {
    const store = useExperiencesStore()
    store.experiences = [
      {
        title: 'Lead Developer',
        company: 'Acme Corp',
        project: 'acme-store',
        year_started: 2024,
        description: 'Leading web architecture',
        tags: ['Vue 3', 'TypeScript'],
        tasks: ['Build Vue 3 app', 'Set up CI'],
      },
      {
        title: 'Freelance Developer',
        year_started: 2020,
        year_ended: 2023,
        tasks: ['Deliver client projects'],
      },
    ]

    const wrapper = mount(MyExperiences, {
      global: {
        plugins: [i18n],
        components: { SubTitle, SubHeader },
      },
    })

    expect(wrapper.text()).toContain('Expériences')
    expect(wrapper.text()).toContain('2024 – Présent')
    expect(wrapper.text()).toContain('Acme Corp :')
    expect(wrapper.text()).toContain('Lead Developer')
    expect(wrapper.text()).toContain('Leading web architecture')
    expect(wrapper.text()).toContain('Vue 3')
    expect(wrapper.text()).toContain('TypeScript')
    expect(wrapper.text()).toContain('Build Vue 3 app')
    expect(wrapper.text()).toContain('2020 – 2023')
    expect(wrapper.text()).toContain('Freelance Developer')

    const projectLink = wrapper.find('a[href="#acme-store"]')
    expect(projectLink.exists()).toBe(true)
    expect(projectLink.text()).toContain('Lead Developer')
  })
})
