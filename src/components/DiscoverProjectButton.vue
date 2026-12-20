<script lang="ts" setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>
<template>
  <a class="bg-brand-hover hover:bg-brand text-white font-bold py-2 px-4 rounded-lg text-center transition-colors">
    {{ t('discoverProject.label') }}
  </a>
</template>
<style scoped>
a {
  max-width: 250px;
}
</style>
