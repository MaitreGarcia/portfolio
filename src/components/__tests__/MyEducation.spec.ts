import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import MyEducation from '../MyEducation.vue'
import SubTitle from '../SubTitle.vue'
import { useEducationsStore } from '@/stores/educations'
import { i18n, setLocale } from '@/i18n'

describe('MyEducation', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    setLocale('fr')
  })

  it('renders education items with graduated years and titles in both locales', async () => {
    const store = useEducationsStore()

    const wrapper = mount(MyEducation, {
      global: {
        plugins: [i18n],
        components: { SubTitle },
      },
    })

    expect(wrapper.text()).toContain('Formation')
    const listItems = wrapper.findAll('li')
    expect(listItems).toHaveLength(store.educations.length)

    for (const [index, education] of store.educations.entries()) {
      expect(listItems[index].text()).toContain(education.graduated_year.toString())
      expect(listItems[index].text()).toContain(education.title)
    }

    setLocale('en')
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('Education')
    expect(wrapper.text()).toContain("Computer Engineering School (Master's Degree)")
  })
})
