<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { UserCircleIcon } from '@heroicons/vue/24/solid'
import CommonContainer from './CommonContainer.vue';

const { t } = useI18n()
</script>
<template>
  <CommonContainer>
    <SubTitle>
      <template #icon>
        <UserCircleIcon class="h-6 w-6" />
      </template>
      {{ t('about.title') }}
    </SubTitle>
    {{ t('about.description') }}
  </CommonContainer>
</template>
