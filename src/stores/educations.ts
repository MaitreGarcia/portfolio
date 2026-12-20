import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { type Education } from '@/models/education'
import { i18n, type SupportedLocale } from '@/i18n'

import jsonEducationFr from '@/assets/education.json' with { type: 'json' }
import jsonEducationEn from '@/assets/nls/education_en.json' with { type: 'json' }

const educationsByLocale: Record<SupportedLocale, Education[]> = {
  fr: jsonEducationFr,
  en: jsonEducationEn,
}

export const useEducationsStore = defineStore('educations', () => {
  const customEducations = ref<Education[] | null>(null)

  const educations = computed<Education[]>({
    get: () =>
      customEducations.value ??
      educationsByLocale[i18n.global.locale.value as SupportedLocale] ??
      educationsByLocale.fr,
    set: (value) => {
      customEducations.value = value
    },
  })

  return { educations }
})
