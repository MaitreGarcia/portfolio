<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import { ArrowDownTrayIcon } from '@heroicons/vue/24/solid'
import LanguageSelector from './LanguageSelector.vue'

defineEmits<{
  'download-cv': []
}>()

const { t } = useI18n()
</script>
<template>
  <div class="flex flex-row px-4 py-2 max-w-screen-lg mx-auto items-center">
    <div class="grow flex flex-row items-center gap-2 text-center smooth-enter-left">
      <div class="flex flex-row gap-1 items-center">
        <LanguageSelector />
      </div>
    </div>
    <a href="https://github.com/MaitreGarcia"
      :aria-label="t('toolbar.visitGithub')"
      class="cursor-pointer rounded-full p-2 flex items-center justify-center transform-gpu hover:scale-110 transition-transform smooth-enter-right">
      <img class="w-[44px] h-[44px]"
        alt="Github logo"
        src="https://ik.imagekit.io/7gl7a1msg/GitHub_White.png" />
    </a>
    <button @click="$emit('download-cv')"
      :aria-label="t('toolbar.downloadCv')"
      class="cursor-pointer border-2 rounded-full p-2 flex items-center justify-center transform-gpu hover:scale-110 transition-transform smooth-enter-right">
      <ArrowDownTrayIcon class="w-6 h-6" />
    </button>
  </div>
</template>
