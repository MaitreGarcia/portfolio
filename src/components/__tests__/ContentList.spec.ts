import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ContentList from '../ContentList.vue'

describe('ContentList', () => {
  it('renders items with and without prepend text', () => {
    const wrapper = mount(ContentList, {
      props: {
        items: [
          { prepend: '2019', label: 'DUT Informatique' },
          { label: 'Task without prepend' },
        ],
      },
    })

    const listItems = wrapper.findAll('li')
    expect(listItems).toHaveLength(2)

    expect(listItems[0].find('span').exists()).toBe(true)
    expect(listItems[0].find('span').text()).toBe('2019')
    expect(listItems[0].text()).toContain('DUT Informatique')

    expect(listItems[1].find('span').exists()).toBe(false)
    expect(listItems[1].text()).toContain('Task without prepend')
  })

  it('renders an empty list when items is empty', () => {
    const wrapper = mount(ContentList, {
      props: { items: [] },
    })

    expect(wrapper.find('ul').exists()).toBe(true)
    expect(wrapper.findAll('li')).toHaveLength(0)
  })
})
