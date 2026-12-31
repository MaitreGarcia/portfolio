<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ArrowLeftIcon, DocumentTextIcon, EnvelopeIcon } from '@heroicons/vue/24/solid'
import Card from '@/components/Card.vue'
import CommonContainer from '@/components/CommonContainer.vue'
import LanguageSelector from '@/components/LanguageSelector.vue'
import { CONTACT_EMAIL } from '@/config/contact'

const { t } = useI18n()
const currentYear = new Date().getFullYear()
</script>
<template>
  <div class="min-h-screen flex flex-col">
    <div class="bg-brand w-full sticky top-0 text-white z-10 shadow-sm">
      <div class="flex flex-row px-4 py-3 max-w-screen-lg mx-auto items-center justify-between gap-4">
        <RouterLink
          to="/"
          class="inline-flex items-center gap-1.5 text-sm font-medium text-sky-100 hover:text-amber-400 transition-colors">
          <ArrowLeftIcon class="w-4 h-4" />
          <span>{{ t('pro.backToPortfolio') }}</span>
        </RouterLink>
        <div class="flex flex-row items-center gap-3">
          <LanguageSelector />
          <RouterLink
            to="/pro#contact"
            class="inline-flex items-center gap-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-brand-dark font-semibold px-4 py-1.5 text-sm shadow-sm transition-colors">
            <EnvelopeIcon class="w-4 h-4" />
            <span>{{ t('pro.contactTitle') }}</span>
          </RouterLink>
        </div>
      </div>
    </div>

    <header class="bg-brand text-white px-4 py-10">
      <div class="max-w-screen-lg mx-auto flex flex-col gap-2">
        <h1 class="text-3xl font-bold tracking-tight">
          {{ t('legal.title') }}
        </h1>
        <p class="text-sky-100/90 text-sm md:text-base">
          {{ t('legal.subtitle') }}
        </p>
      </div>
    </header>

    <main class="flex-1 flex flex-col gap-6 px-4 py-10 max-w-screen-lg mx-auto w-full">
      <CommonContainer>
        <SubTitle>
          <template #icon>
            <DocumentTextIcon class="h-6 w-6" />
          </template>
          {{ t('legal.title') }}
        </SubTitle>

        <div class="grid grid-cols-1 gap-5">
          <Card>
            <div class="p-6 flex flex-col gap-2">
              <SubHeader class="text-brand">{{ t('legal.publisherTitle') }}</SubHeader>
              <p class="text-slate-600 text-sm leading-relaxed">{{ t('legal.publisherBody') }}</p>
              <p class="text-slate-700 text-sm">
                <a :href="`mailto:${CONTACT_EMAIL}`" class="text-brand font-medium hover:underline">
                  {{ CONTACT_EMAIL }}
                </a>
              </p>
            </div>
          </Card>

          <Card>
            <div class="p-6 flex flex-col gap-2">
              <SubHeader class="text-brand">{{ t('legal.hostingTitle') }}</SubHeader>
              <p class="text-slate-600 text-sm leading-relaxed">{{ t('legal.hostingBody') }}</p>
            </div>
          </Card>

          <Card>
            <div class="p-6 flex flex-col gap-2">
              <SubHeader class="text-brand">{{ t('legal.ipTitle') }}</SubHeader>
              <p class="text-slate-600 text-sm leading-relaxed">{{ t('legal.ipBody') }}</p>
            </div>
          </Card>

          <Card>
            <div class="p-6 flex flex-col gap-2">
              <SubHeader class="text-brand">{{ t('legal.privacyTitle') }}</SubHeader>
              <p class="text-slate-600 text-sm leading-relaxed">{{ t('legal.privacyBody') }}</p>
              <p class="text-slate-700 text-sm">
                <a :href="`mailto:${CONTACT_EMAIL}`" class="text-brand font-medium hover:underline">
                  {{ CONTACT_EMAIL }}
                </a>
              </p>
            </div>
          </Card>
        </div>
      </CommonContainer>
    </main>

    <footer class="mt-8 bg-brand text-white">
      <div class="max-w-screen-lg mx-auto px-4 py-6 text-center text-xs text-sky-100/70">
        © {{ currentYear }} Léo Garcia Canelo. {{ t('footer.rights') }}
      </div>
    </footer>
  </div>
</template>
