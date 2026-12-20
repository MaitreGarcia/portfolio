<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { BriefcaseIcon } from '@heroicons/vue/24/solid'
import { useSkillsStore } from '@/stores/skills'
import Card from './Card.vue'
import CommonContainer from './CommonContainer.vue'

const { t } = useI18n()
const skillsStore = useSkillsStore()
</script>
<template>
  <CommonContainer>
    <SubTitle>
      <template #icon>
        <BriefcaseIcon class="h-6 w-6" />
      </template>
      {{ t('skills.title') }}
    </SubTitle>
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
      <Card
        v-for="(skills, category) in skillsStore.skillsByCategory"
        :key="category"
        class="items-stretch">
        <div class="flex flex-col w-full gap-3 p-5">
          <SubHeader class="text-brand pb-2.5 border-b border-slate-100">
            {{ category }}
          </SubHeader>
          <div class="flex flex-col w-full divide-y divide-slate-100/80">
            <div
              v-for="skill in skills"
              :key="`${skill.title}`"
              class="flex flex-row gap-3 items-center justify-between w-full py-2 first:pt-0 last:pb-0">
              <div class="text-slate-800 font-medium text-sm">
                {{ skill.title }}
              </div>
              <div class="shrink-0">
                <span
                  v-if="skill.grade"
                  class="inline-flex items-center rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-800 ring-1 ring-inset ring-teal-700/15">
                  {{ skill.exam }}: {{ skill.grade }} / {{ skill.maxGrade }}
                </span>
                <template v-else>
                  <span
                    v-if="skill.level === 1"
                    class="inline-flex items-center rounded-full bg-amber-100/80 px-2.5 py-0.5 text-xs font-medium text-amber-900 ring-1 ring-inset ring-amber-700/25">
                    {{ t('skills.levels.beginner') }}
                  </span>
                  <span
                    v-if="skill.level === 2"
                    class="inline-flex items-center rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-brand-hover ring-1 ring-inset ring-sky-700/15">
                    {{ t('skills.levels.confirmed') }}
                  </span>
                </template>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  </CommonContainer>
</template>
