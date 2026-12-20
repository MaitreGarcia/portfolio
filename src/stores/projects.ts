import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { type IProject } from '@/models/projects'
import { i18n, type SupportedLocale } from '@/i18n'

import jsonProjectsFr from '@/assets/projects.json' with { type: 'json' }
import jsonProjectsEn from '@/assets/nls/projects_en.json' with { type: 'json' }

const projectsByLocale: Record<SupportedLocale, IProject[]> = {
  fr: jsonProjectsFr,
  en: jsonProjectsEn,
}

export const useProjectsStore = defineStore('projects', () => {
  const customProjects = ref<IProject[] | null>(null)

  const projects = computed<IProject[]>({
    get: () =>
      customProjects.value ??
      projectsByLocale[i18n.global.locale.value as SupportedLocale] ??
      projectsByLocale.fr,
    set: (value) => {
      customProjects.value = value
    },
  })

  return { projects }
})
