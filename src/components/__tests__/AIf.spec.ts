import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import AIf from '../AIf.vue'

describe('AIf', () => {
  it('wraps slot content in an anchor tag when href is provided', () => {
    const wrapper = mount(AIf, {
      props: { href: '#projects' },
      slots: { default: '<span>View Projects</span>' },
    })

    const link = wrapper.find('a')
    expect(link.exists()).toBe(true)
    expect(link.attributes('href')).toBe('#projects')
    expect(link.text()).toBe('View Projects')
  })

  it('renders slot content without an anchor tag when href is omitted or empty', () => {
    const withoutHref = mount(AIf, {
      slots: { default: '<span class="content">Plain Text</span>' },
    })
    expect(withoutHref.find('a').exists()).toBe(false)
    expect(withoutHref.find('.content').text()).toBe('Plain Text')

    const emptyHref = mount(AIf, {
      props: { href: '' },
      slots: { default: '<span class="content">Empty Href</span>' },
    })
    expect(emptyHref.find('a').exists()).toBe(false)
    expect(emptyHref.find('.content').text()).toBe('Empty Href')
  })
})
