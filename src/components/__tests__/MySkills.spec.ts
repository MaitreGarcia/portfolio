import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import MySkills from '../MySkills.vue'
import SubTitle from '../SubTitle.vue'
import SubHeader from '../SubHeader.vue'
import { useSkillsStore } from '@/stores/skills'

describe('MySkills', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('renders categories and skill levels from the store', () => {
    const store = useSkillsStore()
    store.skills = [
      { title: 'VueJS', level: 2, category: 'JavaScript' },
      { title: 'React', level: 1, category: 'JavaScript' },
      { title: 'Anglais', level: 2, exam: 'TOEIC', grade: 900, maxGrade: 990, category: 'Langues' },
    ]

    const wrapper = mount(MySkills, {
      global: {
        components: { SubTitle, SubHeader },
      },
    })

    expect(wrapper.text()).toContain('Compétences')
    expect(wrapper.text()).toContain('JavaScript')
    expect(wrapper.text()).toContain('Langues')
    expect(wrapper.text()).toContain('VueJS')
    expect(wrapper.text()).toContain('Confirmé')
    expect(wrapper.text()).toContain('React')
    expect(wrapper.text()).toContain('Débutant')
    expect(wrapper.text()).toContain('TOEIC: 900 / 990')
  })
})
