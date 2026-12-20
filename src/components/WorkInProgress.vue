<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ExclamationTriangleIcon } from '@heroicons/vue/24/solid';

const { t } = useI18n()
</script>
<template>
  <div class="flex flex-row align-center items-center gap-1 animate-pulse duration-400">
    <ExclamationTriangleIcon class="w-6 h-6" />
    {{ t('workInProgress.label') }}
  </div>
</template>
