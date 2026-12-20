<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { BriefcaseIcon } from '@heroicons/vue/24/solid'
import { useSkillsStore } from '@/stores/skills';
import Card from './Card.vue';
import CommonContainer from './CommonContainer.vue';

const { t } = useI18n()
const skillsStore = useSkillsStore();
</script>
<template>
  <CommonContainer>
    <SubTitle>
      <template #icon>
        <BriefcaseIcon class="h-6 w-6" />
      </template>
      {{ t('skills.title') }}
    </SubTitle>
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
      <Card href="#"
        v-for="(skills, category) in skillsStore.skillsByCategory"
        :key="category"
        class="items-baseline">
        <div class="flex flex-col w-full gap-2 p-5">
          <SubHeader>{{ category }}</SubHeader>
          <div class="flex flex-col w-full">
            <div v-for="skill in skills"
              :key="`${skill.title}`"
              class="flex flex-row gap-4 items-center justify-between w-full">
              <div class="items-center">
                {{ skill.title }}
              </div>
              <div class="text-stone-600 font-thin">
                <template v-if="skill.grade">
                  {{ skill.exam }}: {{ skill.grade }} / {{ skill.maxGrade }}
                </template>
                <template v-else>
                  <template v-if="skill.level === 1">
                    {{ t('skills.levels.beginner') }}
                  </template>
                  <template v-if="skill.level === 2">
                    {{ t('skills.levels.confirmed') }}
                  </template>
                </template>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  </CommonContainer>
</template>
