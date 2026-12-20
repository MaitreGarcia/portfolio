<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { GlobeEuropeAfricaIcon } from '@heroicons/vue/24/solid'
import { toggleLocale, type SupportedLocale } from '@/i18n'

const emit = defineEmits<{
  change: [locale: SupportedLocale]
}>()

const { locale, t } = useI18n()

const currentLocaleLabel = computed(() => locale.value.toUpperCase())

const handleToggle = () => {
  const nextLocale = toggleLocale()
  emit('change', nextLocale)
}
</script>
<template>
  <button
    type="button"
    :aria-label="t('toolbar.switchLanguage')"
    :title="t('toolbar.switchLanguage')"
    class="flex flex-row gap-1 items-center cursor-pointer rounded-full px-3 py-1 border border-white/40 hover:bg-white/10 transition-colors"
    @click="handleToggle">
    <GlobeEuropeAfricaIcon class="w-6 h-6" />
    <span>{{ currentLocaleLabel }}</span>
  </button>
</template>
