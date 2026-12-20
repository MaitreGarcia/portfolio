<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import { useProjectsStore } from '@/stores/projects'
import { ArrowTopRightOnSquareIcon, PresentationChartBarIcon } from '@heroicons/vue/24/solid'
import Card from './Card.vue'
import SubHeader from './SubHeader.vue'
import CommonContainer from './CommonContainer.vue'
import ContentList from './ContentList.vue'

const { t } = useI18n()
const projectsStore = useProjectsStore()
</script>
<template>
  <CommonContainer>
    <SubTitle>
      <template #icon>
        <PresentationChartBarIcon class="h-6 w-6" />
      </template>
      {{ t('projects.title') }}
    </SubTitle>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card
        v-for="project in projectsStore.projects"
        :key="project.id ?? project.title"
        :href="project.url"
        :id="project.id">
        <div
          v-if="project.image"
          class="relative w-full h-56 overflow-hidden bg-slate-100">
          <img
            class="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            :src="project.image"
            :alt="project.title"
            loading="lazy">
          <div class="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/35 to-transparent" />
          <div class="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2">
            <SubHeader class="text-white drop-shadow-sm">
              {{ project.title }}
            </SubHeader>
            <ArrowTopRightOnSquareIcon
              class="w-5 h-5 text-amber-400 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
        <div class="flex flex-col flex-1 justify-between leading-relaxed p-6 gap-4">
          <div
            v-if="!project.image"
            class="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
            <SubHeader class="text-brand">
              {{ project.title }}
            </SubHeader>
            <ArrowTopRightOnSquareIcon class="w-5 h-5 text-amber-700 shrink-0" />
          </div>
          <div
            v-if="project.tags?.length"
            class="flex flex-wrap gap-1.5">
            <span
              v-for="tag in project.tags"
              :key="tag"
              class="inline-flex items-center rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-brand-hover ring-1 ring-inset ring-sky-700/15">
              {{ tag }}
            </span>
          </div>
          <p class="text-slate-600 text-sm">
            {{ project.description }}
          </p>
          <div class="pt-3 border-t border-slate-100 text-sm text-slate-700">
            <ContentList :items="project.features.map((el) => ({ label: el }))" />
          </div>
        </div>
      </Card>
    </div>
  </CommonContainer>
</template>
