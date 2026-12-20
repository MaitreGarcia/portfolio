import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import HomeView from '../HomeView.vue'
import SubTitle from '@/components/SubTitle.vue'
import SubHeader from '@/components/SubHeader.vue'

describe('HomeView', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('renders the header and all portfolio sections', () => {
    const wrapper = mount(HomeView, {
      global: {
        components: { SubTitle, SubHeader },
      },
    })

    expect(wrapper.find('h1').text()).toBe('Léo Garcia Canelo')
    expect(wrapper.find('h2').text()).toBe('Lead Developer')
    expect(wrapper.text()).toContain('A propos de moi')
    expect(wrapper.text()).toContain('Experiences')
    expect(wrapper.text()).toContain('Projects')
    expect(wrapper.text()).toContain('Compétences')
    expect(wrapper.text()).toContain('Formation')
  })

  it('opens the CV PDF in a new tab when download CV is clicked', async () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null)

    const wrapper = mount(HomeView, {
      global: {
        components: { SubTitle, SubHeader },
      },
    })

    await wrapper.find('button[aria-label="Download-CV"]').trigger('click')
    expect(openSpy).toHaveBeenCalledWith('/CV_Leo_Garcia_Canelo_fr.pdf', '_blank')

    openSpy.mockRestore()
  })
})
