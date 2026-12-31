import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import ProView from '../ProView.vue'
import SubTitle from '@/components/SubTitle.vue'
import SubHeader from '@/components/SubHeader.vue'
import router from '@/router'
import { i18n, setLocale } from '@/i18n'
import { CONTACT_EMAIL } from '@/config/contact'

describe('ProView', () => {
  beforeEach(() => {
    setLocale('fr')
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders services, process steps, and contact details in French and English', async () => {
    const wrapper = mount(ProView, {
      global: {
        plugins: [i18n, router],
        components: { SubTitle, SubHeader },
      },
    })

    expect(wrapper.find('h1').text()).toBe('Architecture Web, Qualité & Automatisation')
    expect(wrapper.text()).toContain('Mes prestations')
    expect(wrapper.text()).toContain('Comment nous travaillons ensemble')
    expect(wrapper.find('a[href="/"]').exists()).toBe(true)
    expect(wrapper.find(`a[href="mailto:${CONTACT_EMAIL}"]`).exists()).toBe(true)

    setLocale('en')
    await wrapper.vm.$nextTick()

    expect(wrapper.find('h1').text()).toBe('Web Architecture, Quality & Automation')
    expect(wrapper.text()).toContain('Services')
    expect(wrapper.text()).toContain('How we work together')
  })

  it('shows a validation error when required fields are missing or invalid', async () => {
    const wrapper = mount(ProView, {
      global: {
        plugins: [i18n, router],
        components: { SubTitle, SubHeader },
      },
    })

    await wrapper.find('form').trigger('submit')
    expect(wrapper.find('[role="alert"]').exists()).toBe(true)
  })

  it('submits to /api/contact and shows confirmation on success', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), { status: 200 })
    )

    const wrapper = mount(ProView, {
      global: {
        plugins: [i18n, router],
        components: { SubTitle, SubHeader },
      },
    })

    await wrapper.find('input[placeholder="Jean Dupont"]').setValue('Alice Martin')
    await wrapper.find('input[type="email"]').setValue('alice@acme.com')
    await wrapper.find('select').setValue('quality')
    await wrapper.find('textarea').setValue('We need a Cypress & SonarQube audit.')

    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(fetchSpy).toHaveBeenCalledWith(
      '/api/contact',
      expect.objectContaining({
        method: 'POST',
      })
    )
    expect(wrapper.text()).toContain('Message envoyé avec succès !')
  })

  it('shows mailto fallback when /api/contact fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ error: 'Unavailable' }), { status: 503 })
    )

    const wrapper = mount(ProView, {
      global: {
        plugins: [i18n, router],
        components: { SubTitle, SubHeader },
      },
    })

    await wrapper.find('input[placeholder="Jean Dupont"]').setValue('Alice Martin')
    await wrapper.find('input[type="email"]').setValue('alice@acme.com')
    await wrapper.find('textarea').setValue('Project request')

    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(wrapper.find('[role="alert"]').exists()).toBe(true)
    expect(wrapper.find(`a[href^="mailto:${CONTACT_EMAIL}?"]`).exists()).toBe(true)
  })
})
