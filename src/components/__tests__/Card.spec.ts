import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import Card from '../Card.vue'

describe('Card', () => {
  it('renders slot content with default attributes when href is not provided', () => {
    const wrapper = mount(Card, {
      slots: { default: '<p>Card body</p>' },
    })

    const anchor = wrapper.find('a')
    expect(anchor.exists()).toBe(true)
    expect(anchor.attributes('href')).toBe('')
    expect(anchor.attributes('target')).toBe('')
    expect(anchor.classes()).not.toContain('md:flex-row-reverse')
    expect(anchor.text()).toBe('Card body')
  })

  it('sets href and target="_blank" when href is provided', () => {
    const wrapper = mount(Card, {
      props: { href: 'https://example.com' },
      slots: { default: 'External Link' },
    })

    const anchor = wrapper.find('a')
    expect(anchor.attributes('href')).toBe('https://example.com')
    expect(anchor.attributes('target')).toBe('_blank')
  })

  it('applies md:flex-row-reverse class when reverse is true', () => {
    const wrapper = mount(Card, {
      props: { reverse: true },
    })

    expect(wrapper.find('a').classes()).toContain('md:flex-row-reverse')
  })
})
