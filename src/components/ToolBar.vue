<script lang="ts" setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowDownTrayIcon, EnvelopeIcon } from '@heroicons/vue/24/solid'
import LanguageSelector from './LanguageSelector.vue'

defineEmits<{
  'download-cv': []
}>()

const { t } = useI18n()

const navItems = computed(() => [
  { href: '#about', label: t('nav.about') },
  { href: '#experiences', label: t('nav.experiences') },
  { href: '#projects', label: t('nav.projects') },
  { href: '#skills', label: t('nav.skills') },
  { href: '#education', label: t('nav.education') },
])
</script>
<template>
  <div class="flex flex-row px-4 py-2 max-w-screen-lg mx-auto items-center justify-between gap-4">
    <div class="flex flex-row items-center gap-2 smooth-enter-left">
      <LanguageSelector />
    </div>
    <nav
      aria-label="Sections"
      class="hidden md:flex flex-row items-center gap-6">
      <a
        v-for="item in navItems"
        :key="item.href"
        :href="item.href"
        class="text-sm font-medium text-sky-100/90 hover:text-amber-400 transition-colors">
        {{ item.label }}
      </a>
    </nav>
    <div class="flex flex-row items-center gap-2 smooth-enter-right">
      <RouterLink
        to="/pro"
        class="inline-flex items-center gap-1.5 rounded-full border border-amber-400/70 text-amber-300 hover:bg-amber-400/15 font-medium px-3 py-1.5 text-sm transition-colors">
        <EnvelopeIcon class="w-4 h-4" />
        <span class="hidden sm:inline">{{ t('toolbar.contactPro') }}</span>
      </RouterLink>
      <a href="https://www.linkedin.com/in/l%C3%A9o-garcia-canelo"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="t('toolbar.visitLinkedin')"
        class="cursor-pointer rounded-full p-2 flex items-center justify-center text-white hover:text-amber-400 transform-gpu hover:scale-110 transition-all">
        <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      </a>
      <a href="https://github.com/MaitreGarcia"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="t('toolbar.visitGithub')"
        class="cursor-pointer rounded-full p-2 flex items-center justify-center transform-gpu hover:scale-110 transition-transform">
        <img class="w-[40px] h-[40px]"
          alt="Github logo"
          src="https://ik.imagekit.io/7gl7a1msg/GitHub_White.png" />
      </a>
      <button @click="$emit('download-cv')"
        :aria-label="t('toolbar.downloadCv')"
        class="cursor-pointer bg-amber-500 hover:bg-amber-400 text-brand-dark rounded-full p-2.5 flex items-center justify-center shadow-sm transform-gpu hover:scale-110 transition-all">
        <ArrowDownTrayIcon class="w-5 h-5" />
      </button>
    </div>
  </div>
</template>
