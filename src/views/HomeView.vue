<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import MyExperiences from '@/components/MyExperiences.vue';
import MySkills from '@/components/MySkills.vue';
import MyEducation from '@/components/MyEducation.vue';
import AboutMe from '@/components/AboutMe.vue';
import ToolBar from '@/components/ToolBar.vue';

import { ComputerDesktopIcon } from '@heroicons/vue/24/solid'
import MyProjects from '@/components/MyProjects.vue';

const { locale, t } = useI18n()

const cvFiles: Record<string, string> = {
  fr: '/CV_Leo_Garcia_Canelo_fr.pdf',
  en: '/CV_Leo_Garcia_Canelo_en.pdf',
}

const downloadCV = () => {
  const cvUrl = cvFiles[locale.value] ?? cvFiles.fr
  window.open(cvUrl, '_blank')
}
</script>
<template>
  <header class="flex flex-col bg-brand p-6 w-full justify-center items-center h-[300px] gap-3">
    <img src="https://ik.imagekit.io/7gl7a1msg/profile.webp"
      alt="Léo Garcia Canelo"
      class="rounded-full h-40 w-40 mx-auto ring-4 ring-amber-400/80 shadow-lg object-cover" />
    <div class="smooth-enter-top flex flex-col justify-center items-center gap-1">
      <h1 class="text-white text-3xl tracking-tight"><b>Léo</b> Garcia Canelo</h1>
      <div class="text-sky-100/90 flex flex-row items-center justify-center gap-1.5">
        <ComputerDesktopIcon class="w-5 h-5 text-amber-400" />
        <h2 class="text-xl font-light tracking-wide">
          {{ t('header.role') }}
        </h2>
      </div>
    </div>
  </header>
  <div class="bg-brand w-full sticky top-0 text-white z-10 shadow-sm">
    <ToolBar @download-cv="downloadCV" />
  </div>
  <main class="flex flex-col gap-8 px-4 py-8 max-w-screen-lg mx-auto">
    <AboutMe />
    <MyExperiences />
    <MyProjects />
    <MySkills />
    <MyEducation />
  </main>
</template>
