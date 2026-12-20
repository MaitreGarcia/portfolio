import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { type Skill } from '@/models/skill'
import { i18n, type SupportedLocale } from '@/i18n'

import jsonSkillsFr from '@/assets/skills.json' with { type: 'json' }
import jsonSkillsEn from '@/assets/nls/skills_en.json' with { type: 'json' }

const skillsByLocale: Record<SupportedLocale, Skill[]> = {
  fr: jsonSkillsFr,
  en: jsonSkillsEn,
}

export const useSkillsStore = defineStore('skills', () => {
  const customSkills = ref<Skill[] | null>(null)

  const skills = computed<Skill[]>({
    get: () =>
      customSkills.value ??
      skillsByLocale[i18n.global.locale.value as SupportedLocale] ??
      skillsByLocale.fr,
    set: (value) => {
      customSkills.value = value
    },
  })

  const skillsByCategory = computed<Record<string, Skill[]>>(() => {
    return skills.value.reduce<Record<string, Skill[]>>((acc, el: Skill) => {
      if (!acc[el.category]) {
        acc[el.category] = []
      }
      acc[el.category].push(el)
      return acc
    }, {})
  })

  return { skills, skillsByCategory }
})
