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
  <header class="flex flex-col bg-blue-600 p-4 w-full justify-center items-center h-[300px] gap-2">
    <img src="https://ik.imagekit.io/7gl7a1msg/profile.webp"
      alt="Léo Garcia Canelo"
      class="rounded-full h-40 w-40 mx-auto" />
    <div class="smooth-enter-top flex flex-col justify-center items-center">
      <h1 class="text-white text-3xl"><b>Léo</b> Garcia Canelo</h1>
      <div class="text-white flex flex-row items-center justify-center gap-1">
        <ComputerDesktopIcon class="w-6 h-6" />
        <h2 class="text-2x">
          {{ t('header.role') }}
        </h2>
      </div>
    </div>
  </header>
  <div class="bg-blue-600 w-full sticky top-0 text-white z-10">
    <ToolBar @download-cv="downloadCV" />
  </div>
  <main class="flex flex-col gap-5 p-4 max-w-screen-lg mx-auto">
    <AboutMe />
    <MyExperiences />
    <MyProjects />
    <MySkills />
    <MyEducation />
  </main>
</template>
