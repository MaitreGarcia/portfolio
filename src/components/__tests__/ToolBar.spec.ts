import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ToolBar from '../ToolBar.vue'
import router from '@/router'
import { i18n, setLocale } from '@/i18n'

describe('ToolBar', () => {
  beforeEach(() => {
    setLocale('fr')
  })

  it('renders the GitHub link, LinkedIn link, Pro contact button, language selector, and nav links', () => {
    const wrapper = mount(ToolBar, {
      global: {
        plugins: [i18n, router],
      },
    })

    const proLink = wrapper.find('a[href="/pro"]')
    expect(proLink.exists()).toBe(true)

    const githubLink = wrapper.find('a[aria-label="Visiter GitHub"]')
    expect(githubLink.exists()).toBe(true)
    expect(githubLink.attributes('href')).toBe('https://github.com/MaitreGarcia')

    const linkedinLink = wrapper.find('a[aria-label="Visiter LinkedIn"]')
    expect(linkedinLink.exists()).toBe(true)
    expect(linkedinLink.attributes('href')).toBe('https://www.linkedin.com/in/l%C3%A9o-garcia-canelo')
    expect(wrapper.find('button[aria-label="Passer en anglais"]').exists()).toBe(true)

    const navLinks = wrapper.findAll('nav a')
    expect(navLinks.map((el) => el.attributes('href'))).toEqual([
      '#about',
      '#experiences',
      '#projects',
      '#skills',
      '#education',
    ])
  })

  it('emits download-cv when the download button is clicked', async () => {
    const wrapper = mount(ToolBar, {
      global: {
        plugins: [i18n, router],
      },
    })

    const button = wrapper.find('button[aria-label="Télécharger le CV"]')
    expect(button.exists()).toBe(true)

    await button.trigger('click')
    expect(wrapper.emitted('download-cv')).toHaveLength(1)
  })
})
