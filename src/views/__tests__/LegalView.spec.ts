import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import LegalView from '../LegalView.vue'
import SubTitle from '@/components/SubTitle.vue'
import SubHeader from '@/components/SubHeader.vue'
import router from '@/router'
import { i18n, setLocale } from '@/i18n'
import { CONTACT_EMAIL } from '@/config/contact'

describe('LegalView', () => {
  beforeEach(() => {
    setLocale('fr')
  })

  it('renders legal sections in French and English', async () => {
    const wrapper = mount(LegalView, {
      global: {
        plugins: [i18n, router],
        components: { SubTitle, SubHeader },
      },
    })

    expect(wrapper.find('h1').text()).toBe('Mentions légales')
    expect(wrapper.text()).toContain('Éditeur du site')
    expect(wrapper.text()).toContain('Hébergement')
    expect(wrapper.text()).toContain('Données personnelles & RGPD')
    expect(wrapper.find(`a[href="mailto:${CONTACT_EMAIL}"]`).exists()).toBe(true)

    setLocale('en')
    await wrapper.vm.$nextTick()

    expect(wrapper.find('h1').text()).toBe('Legal Notice')
    expect(wrapper.text()).toContain('Publisher')
    expect(wrapper.text()).toContain('Hosting')
    expect(wrapper.text()).toContain('Personal Data & GDPR')
  })
})
