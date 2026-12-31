<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import MyExperiences from '@/components/MyExperiences.vue'
import MySkills from '@/components/MySkills.vue'
import MyEducation from '@/components/MyEducation.vue'
import AboutMe from '@/components/AboutMe.vue'
import ToolBar from '@/components/ToolBar.vue'
import MyProjects from '@/components/MyProjects.vue'

import { ArrowDownTrayIcon, ComputerDesktopIcon, EnvelopeIcon } from '@heroicons/vue/24/solid'
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/config/contact'

const { locale, t } = useI18n()

const cvFiles: Record<string, string> = {
  fr: '/CV_Leo_Garcia_Canelo_fr.pdf',
  en: '/CV_Leo_Garcia_Canelo_en.pdf',
}

const downloadCV = () => {
  const cvUrl = cvFiles[locale.value] ?? cvFiles.fr
  window.open(cvUrl, '_blank')
}

const currentYear = new Date().getFullYear()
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
  <main class="flex flex-col gap-10 px-4 py-8 max-w-screen-lg mx-auto">
    <section id="about" class="scroll-mt-20">
      <AboutMe />
    </section>
    <section id="experiences" class="scroll-mt-20">
      <MyExperiences />
    </section>
    <section id="projects" class="scroll-mt-20">
      <MyProjects />
    </section>
    <section id="skills" class="scroll-mt-20">
      <MySkills />
    </section>
    <section id="education" class="scroll-mt-20">
      <MyEducation />
    </section>
  </main>
  <footer class="mt-12 bg-brand text-white">
    <div class="max-w-screen-lg mx-auto px-4 py-8 flex flex-col gap-6">
      <div class="flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="text-center md:text-left">
          <div class="text-lg font-bold tracking-tight">Léo Garcia Canelo</div>
          <div class="text-sm text-sky-100/80">{{ t('header.role') }}</div>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-3">
          <RouterLink
            to="/pro#contact"
            class="inline-flex items-center gap-2 rounded-full border border-amber-400/70 text-amber-300 hover:bg-amber-400/15 font-medium px-4 py-2 text-sm transition-colors">
            <EnvelopeIcon class="w-4 h-4" />
            <span>{{ t('footer.contact') }}</span>
          </RouterLink>
          <a
            :href="`mailto:${CONTACT_EMAIL}`"
            class="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors">
            <EnvelopeIcon class="w-4 h-4 text-amber-400" />
            <span>{{ CONTACT_EMAIL }}</span>
          </a>
          <a
            :href="LINKEDIN_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors">
            <span>LinkedIn</span>
          </a>
          <a
            :href="GITHUB_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors">
            <span>GitHub</span>
          </a>
          <button
            type="button"
            class="cursor-pointer inline-flex items-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-brand-dark font-semibold px-4 py-2 text-sm shadow-sm transition-colors"
            @click="downloadCV">
            <ArrowDownTrayIcon class="w-4 h-4" />
            <span>{{ t('footer.downloadCv') }}</span>
          </button>
        </div>
      </div>
      <div class="border-t border-white/15 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-sky-100/70">
        <span>© {{ currentYear }} Léo Garcia Canelo. {{ t('footer.rights') }}</span>
        <RouterLink to="/mentions-legales" class="hover:text-white underline-offset-4 hover:underline transition-colors">
          {{ t('footer.legal') }}
        </RouterLink>
      </div>
    </div>
  </footer>
</template>
