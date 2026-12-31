import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import HomeView from '../HomeView.vue'
import SubTitle from '@/components/SubTitle.vue'
import SubHeader from '@/components/SubHeader.vue'
import router from '@/router'
import { i18n, setLocale } from '@/i18n'
import { CONTACT_EMAIL } from '@/config/contact'

describe('HomeView', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    setLocale('fr')
  })

  it('renders the header and all portfolio sections in French and switches to English', async () => {
    const wrapper = mount(HomeView, {
      global: {
        plugins: [i18n, router],
        components: { SubTitle, SubHeader },
      },
    })

    expect(wrapper.find('h1').text()).toBe('Léo Garcia Canelo')
    expect(wrapper.find('h2').text()).toBe('Lead Developer')
    expect(wrapper.text()).toContain('À propos de moi')
    expect(wrapper.text()).toContain('Expériences')
    expect(wrapper.text()).toContain('Projets')
    expect(wrapper.text()).toContain('Compétences')
    expect(wrapper.text()).toContain('Formation')
    expect(wrapper.find(`footer a[href="mailto:${CONTACT_EMAIL}"]`).exists()).toBe(true)
    expect(
      wrapper.find('footer a[href="https://www.linkedin.com/in/l%C3%A9o-garcia-canelo"]').exists()
    ).toBe(true)

    await wrapper.find('button[aria-label="Passer en anglais"]').trigger('click')

    expect(wrapper.text()).toContain('About me')
    expect(wrapper.text()).toContain('Experiences')
    expect(wrapper.text()).toContain('2024 – Present')
    expect(wrapper.text()).toContain('Projects')
    expect(wrapper.text()).toContain('Skills')
    expect(wrapper.text()).toContain('Education')
    expect(wrapper.text()).toContain('Lead Developer - OnlineStore')
  })

  it('opens the localized CV PDF in a new tab when download CV is clicked', async () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null)

    const wrapper = mount(HomeView, {
      global: {
        plugins: [i18n, router],
        components: { SubTitle, SubHeader },
      },
    })

    await wrapper.find('button[aria-label="Télécharger le CV"]').trigger('click')
    expect(openSpy).toHaveBeenCalledWith('/CV_Leo_Garcia_Canelo_fr.pdf', '_blank')

    setLocale('en')
    await wrapper.vm.$nextTick()

    await wrapper.find('button[aria-label="Download CV"]').trigger('click')
    expect(openSpy).toHaveBeenCalledWith('/CV_Leo_Garcia_Canelo_en.pdf', '_blank')

    openSpy.mockRestore()
  })
})
