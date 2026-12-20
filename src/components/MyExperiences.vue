<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useExperiencesStore } from '@/stores/experiences'
import { WindowIcon, CalendarIcon } from '@heroicons/vue/24/solid'
import CommonContainer from './CommonContainer.vue'
import ContentList from './ContentList.vue'
import AIf from './AIf.vue'

const { t } = useI18n()
const experiencesStore = useExperiencesStore()
</script>
<template>
  <CommonContainer>
    <SubTitle>
      <template #icon>
        <WindowIcon class="h-6 w-6" />
      </template>
      {{ t('experiences.title') }}
    </SubTitle>
    <div class="relative pl-6 ml-2 border-l-2 border-slate-200 flex flex-col gap-8">
      <div
        v-for="experience in experiencesStore.experiences"
        :key="`${experience.company ?? 'freelance'}-${experience.title}-${experience.year_started}`"
        class="relative flex flex-col gap-3">
        <div
          aria-hidden="true"
          class="absolute -left-[33px] top-2 h-3.5 w-3.5 rounded-full ring-4"
          :class="experience.year_ended ? 'bg-brand ring-surface' : 'bg-amber-600 ring-amber-100'" />
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <AIf :href="experience.project ? `#${experience.project}` : ''">
            <SubHeader class="text-slate-900 leading-snug">
              <template v-if="experience.company">
                <span class="text-brand">{{ experience.company }}</span> :
              </template>
              {{ experience.title }}
            </SubHeader>
          </AIf>
          <div
            v-if="experience.year_started"
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand bg-sky-50 ring-1 ring-inset ring-sky-700/15 px-3 py-1 rounded-full w-fit shrink-0 leading-none">
            <CalendarIcon class="h-4 w-4 text-amber-700 shrink-0" />
            <span>
              {{ experience.year_started }} – {{ experience.year_ended ?? t('experiences.present') }}
            </span>
          </div>
        </div>
        <div
          v-if="experience.tags?.length"
          class="flex flex-wrap gap-1.5">
          <span
            v-for="tag in experience.tags"
            :key="tag"
            class="inline-flex items-center rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-brand-hover ring-1 ring-inset ring-sky-700/15">
            {{ tag }}
          </span>
        </div>
        <p v-if="experience.description" class="text-slate-600 leading-relaxed">
          {{ experience.description }}
        </p>
        <ContentList :items="experience.tasks.map((el) => ({ label: el }))" />
      </div>
    </div>
  </CommonContainer>
</template>
