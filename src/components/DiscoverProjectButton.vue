<script lang="ts" setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>
<template>
  <a class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded text-center">
    {{ t('discoverProject.label') }}
  </a>
</template>
<style scoped>
a {
  max-width: 250px;
}
</style>
