import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import LanguageSelector from '../LanguageSelector.vue'
import { i18n, setLocale } from '@/i18n'

describe('LanguageSelector', () => {
  beforeEach(() => {
    setLocale('fr')
  })

  it('displays current locale and toggles between FR and EN on click', async () => {
    const wrapper = mount(LanguageSelector, {
      global: {
        plugins: [i18n],
      },
    })

    const button = wrapper.find('button')
    expect(button.text()).toContain('FR')
    expect(button.attributes('aria-label')).toBe('Passer en anglais')

    await button.trigger('click')
    expect(i18n.global.locale.value).toBe('en')
    expect(button.text()).toContain('EN')
    expect(button.attributes('aria-label')).toBe('Switch to French')
    expect(wrapper.emitted('change')).toEqual([['en']])

    await button.trigger('click')
    expect(i18n.global.locale.value).toBe('fr')
    expect(button.text()).toContain('FR')
    expect(wrapper.emitted('change')).toEqual([['en'], ['fr']])
  })
})
