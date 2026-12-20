import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import Card from '../Card.vue'

describe('Card', () => {
  it('renders a div without link attributes when href is not provided', () => {
    const wrapper = mount(Card, {
      slots: { default: '<p>Card body</p>' },
    })

    expect(wrapper.element.tagName).toBe('DIV')
    expect(wrapper.attributes('href')).toBeUndefined()
    expect(wrapper.attributes('target')).toBeUndefined()
    expect(wrapper.classes()).not.toContain('md:flex-row-reverse')
    expect(wrapper.text()).toBe('Card body')
  })

  it('renders an external anchor with href, target, and rel when href is provided', () => {
    const wrapper = mount(Card, {
      props: { href: 'https://example.com' },
      slots: { default: 'External Link' },
    })

    expect(wrapper.element.tagName).toBe('A')
    expect(wrapper.attributes('href')).toBe('https://example.com')
    expect(wrapper.attributes('target')).toBe('_blank')
    expect(wrapper.attributes('rel')).toBe('noopener noreferrer')
  })

  it('applies md:flex-row-reverse class when reverse is true', () => {
    const wrapper = mount(Card, {
      props: { reverse: true },
    })

    expect(wrapper.classes()).toContain('md:flex-row-reverse')
  })
})
