import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ToolBar from '../ToolBar.vue'
import { i18n, setLocale } from '@/i18n'

describe('ToolBar', () => {
  beforeEach(() => {
    setLocale('fr')
  })

  it('renders the GitHub link, language selector, and localized labels', () => {
    const wrapper = mount(ToolBar, {
      global: {
        plugins: [i18n],
      },
    })

    const link = wrapper.find('a[aria-label="Visiter GitHub"]')
    expect(link.exists()).toBe(true)
    expect(link.attributes('href')).toBe('https://github.com/MaitreGarcia')
    expect(wrapper.find('button[aria-label="Passer en anglais"]').exists()).toBe(true)
  })

  it('emits download-cv when the download button is clicked', async () => {
    const wrapper = mount(ToolBar, {
      global: {
        plugins: [i18n],
      },
    })

    const button = wrapper.find('button[aria-label="Télécharger le CV"]')
    expect(button.exists()).toBe(true)

    await button.trigger('click')
    expect(wrapper.emitted('download-cv')).toHaveLength(1)
  })
})
