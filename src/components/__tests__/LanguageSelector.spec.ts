import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import LanguageSelector from '../LanguageSelector.vue'

describe('LanguageSelector', () => {
  it('displays FR and emits displayMenu on click', async () => {
    const wrapper = mount(LanguageSelector)

    expect(wrapper.text()).toContain('FR')

    await wrapper.find('div').trigger('click')
    expect(wrapper.emitted('displayMenu')).toHaveLength(1)
  })
})
