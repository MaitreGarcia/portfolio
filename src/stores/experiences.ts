import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { type Experiences } from '@/models/experiences'
import { i18n, type SupportedLocale } from '@/i18n'

import jsonExperiencesFr from '@/assets/experiences.json' with { type: 'json' }
import jsonExperiencesEn from '@/assets/nls/experiences_en.json' with { type: 'json' }

const experiencesByLocale: Record<SupportedLocale, Experiences[]> = {
  fr: jsonExperiencesFr,
  en: jsonExperiencesEn,
}

export const useExperiencesStore = defineStore('experiences', () => {
  const customExperiences = ref<Experiences[] | null>(null)

  const experiences = computed<Experiences[]>({
    get: () =>
      customExperiences.value ??
      experiencesByLocale[i18n.global.locale.value as SupportedLocale] ??
      experiencesByLocale.fr,
    set: (value) => {
      customExperiences.value = value
    },
  })

  return { experiences }
})
