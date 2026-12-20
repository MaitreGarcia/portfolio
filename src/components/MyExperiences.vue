<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useExperiencesStore } from '@/stores/experiences';
import { WindowIcon, CalendarIcon } from '@heroicons/vue/24/solid'
import CommonContainer from './CommonContainer.vue';
import ContentList from './ContentList.vue';
import AIf from './AIf.vue';

const { t } = useI18n()
const experiencesStore = useExperiencesStore();
</script>
<template>
  <CommonContainer>
    <SubTitle>
      <template #icon>
        <WindowIcon class="h-6 w-6" />
      </template>
      {{ t('experiences.title') }}
    </SubTitle>
    <div v-for="experience in experiencesStore.experiences"
      :key="`${experience.company ?? 'freelance'}-${experience.title}-${experience.year_started}`"
      class="flex flex-col gap-4">
      <div class="flex flex-col md:flex-row gap-2">
        <SubHeader v-if="experience.year_ended"
          class="flex flex-row items-center gap-2 font-medium text-brand">
          <CalendarIcon class="h-5 w-5 text-amber-700" />
          {{ experience.year_started }}
          -
          {{ experience.year_ended }}:
        </SubHeader>
        <AIf :href="experience.project ? `#${experience.project}` : ''">
          <SubHeader>
            <template v-if="experience.company">
              {{ experience.company }} :
            </template>
            {{ experience.title }}
          </SubHeader>
        </AIf>
      </div>
      <p v-if="experience.description">{{ experience.description }}</p>
      <ContentList :items="experience.tasks.map((el) => ({ label: el }))" />
    </div>
  </CommonContainer>
</template>
