import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ToolBar from '../ToolBar.vue'

describe('ToolBar', () => {
  it('renders the GitHub profile link with accessible label', () => {
    const wrapper = mount(ToolBar)

    const link = wrapper.find('a[aria-label="Visit Github"]')
    expect(link.exists()).toBe(true)
    expect(link.attributes('href')).toBe('https://github.com/MaitreGarcia')
  })

  it('emits download-cv when the download button is clicked', async () => {
    const wrapper = mount(ToolBar)

    const button = wrapper.find('button[aria-label="Download-CV"]')
    expect(button.exists()).toBe(true)

    await button.trigger('click')
    expect(wrapper.emitted('download-cv')).toHaveLength(1)
  })
})
