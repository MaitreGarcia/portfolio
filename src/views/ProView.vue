<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  ArrowDownTrayIcon,
  ArrowLeftIcon,
  BriefcaseIcon,
  CalendarDaysIcon,
  CheckCircleIcon,
  ClipboardDocumentIcon,
  CodeBracketSquareIcon,
  EnvelopeIcon,
  PaperAirplaneIcon,
  PhoneIcon,
  ServerStackIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UserGroupIcon,
} from '@heroicons/vue/24/solid'
import Card from '@/components/Card.vue'
import CommonContainer from '@/components/CommonContainer.vue'
import LanguageSelector from '@/components/LanguageSelector.vue'
import {
  BOOKING_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  GITHUB_URL,
  LINKEDIN_URL,
} from '@/config/contact'

const { locale, t } = useI18n()

const cvFiles: Record<string, string> = {
  fr: '/CV_Leo_Garcia_Canelo_fr.pdf',
  en: '/CV_Leo_Garcia_Canelo_en.pdf',
}

const downloadCV = () => {
  const cvUrl = cvFiles[locale.value] ?? cvFiles.fr
  window.open(cvUrl, '_blank')
}

const services = computed(() => [
  {
    key: 'architecture',
    icon: CodeBracketSquareIcon,
    title: t('pro.services.architecture.title'),
    description: t('pro.services.architecture.description'),
    tags: ['Vue 3', 'TypeScript', 'SSR', 'FSD'],
  },
  {
    key: 'quality',
    icon: ShieldCheckIcon,
    title: t('pro.services.quality.title'),
    description: t('pro.services.quality.description'),
    tags: ['Vitest', 'Cypress', 'SonarQube', 'Unlighthouse'],
  },
  {
    key: 'leadership',
    icon: UserGroupIcon,
    title: t('pro.services.leadership.title'),
    description: t('pro.services.leadership.description'),
    tags: ['Code Review', 'Architecture', 'Mentoring'],
  },
  {
    key: 'fullstack',
    icon: ServerStackIcon,
    title: t('pro.services.fullstack.title'),
    description: t('pro.services.fullstack.description'),
    tags: ['Node.js', 'Docker', 'Kubernetes', 'GitLab CI'],
  },
])

const processSteps = computed(() => [
  {
    key: 'step1',
    title: t('pro.process.step1.title'),
    description: t('pro.process.step1.description'),
  },
  {
    key: 'step2',
    title: t('pro.process.step2.title'),
    description: t('pro.process.step2.description'),
  },
  {
    key: 'step3',
    title: t('pro.process.step3.title'),
    description: t('pro.process.step3.description'),
  },
])

const serviceOptions = computed(() => [
  { value: 'architecture', label: t('pro.form.servicesOptions.architecture') },
  { value: 'quality', label: t('pro.form.servicesOptions.quality') },
  { value: 'leadership', label: t('pro.form.servicesOptions.leadership') },
  { value: 'fullstack', label: t('pro.form.servicesOptions.fullstack') },
  { value: 'other', label: t('pro.form.servicesOptions.other') },
])

const form = reactive({
  name: '',
  email: '',
  company: '',
  service: 'architecture',
  message: '',
  website: '',
})

const formError = ref('')
const sendError = ref(false)
const sending = ref(false)
const submitted = ref(false)
const copied = ref(false)

const selectedServiceLabel = computed(
  () => serviceOptions.value.find((opt) => opt.value === form.service)?.label ?? form.service
)

const formattedSummary = computed(() => {
  const lines = [
    `${t('pro.form.name')}: ${form.name.trim()}`,
    `${t('pro.form.email')}: ${form.email.trim()}`,
  ]
  if (form.company.trim()) {
    lines.push(`${t('pro.form.company')}: ${form.company.trim()}`)
  }
  lines.push(`${t('pro.form.service')}: ${selectedServiceLabel.value}`)
  lines.push('', form.message.trim())
  return lines.join('\n')
})

const mailtoHref = computed(() => {
  const subject = `[Portfolio Pro] ${selectedServiceLabel.value} - ${form.name.trim()}`
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedSummary.value)}`
})

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())

const handleSubmit = async () => {
  if (!form.name.trim() || !isValidEmail(form.email) || !form.message.trim()) {
    formError.value = t('pro.form.errorRequired')
    return
  }

  formError.value = ''
  sendError.value = false
  sending.value = true
  copied.value = false

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim(),
        service: selectedServiceLabel.value,
        message: form.message.trim(),
        website: form.website,
      }),
    })

    if (!response.ok) {
      sendError.value = true
      return
    }

    submitted.value = true
  } catch {
    sendError.value = true
  } finally {
    sending.value = false
  }
}

const copySummary = async () => {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(formattedSummary.value)
    copied.value = true
  }
}

const resetForm = () => {
  form.name = ''
  form.email = ''
  form.company = ''
  form.service = 'architecture'
  form.message = ''
  form.website = ''
  formError.value = ''
  sendError.value = false
  submitted.value = false
  copied.value = false
}

const currentYear = new Date().getFullYear()
</script>
<template>
  <div class="min-h-screen flex flex-col">
    <div class="bg-brand w-full sticky top-0 text-white z-10 shadow-sm">
      <div class="flex flex-row px-4 py-3 max-w-screen-lg mx-auto items-center justify-between gap-4">
        <div class="flex flex-row items-center gap-3">
          <RouterLink
            to="/"
            class="inline-flex items-center gap-1.5 text-sm font-medium text-sky-100 hover:text-amber-400 transition-colors">
            <ArrowLeftIcon class="w-4 h-4" />
            <span>{{ t('pro.backToPortfolio') }}</span>
          </RouterLink>
        </div>
        <div class="flex flex-row items-center gap-3">
          <LanguageSelector />
          <a
            href="#contact"
            class="inline-flex items-center gap-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-brand-dark font-semibold px-4 py-1.5 text-sm shadow-sm transition-colors">
            <EnvelopeIcon class="w-4 h-4" />
            <span>{{ t('pro.contactTitle') }}</span>
          </a>
        </div>
      </div>
    </div>

    <header class="bg-brand text-white px-4 py-14">
      <div class="max-w-screen-lg mx-auto flex flex-col items-center text-center gap-5">
        <span class="inline-flex items-center gap-2 rounded-full bg-amber-500/15 text-amber-300 ring-1 ring-inset ring-amber-400/40 px-4 py-1 text-xs font-semibold tracking-wide uppercase">
          <SparklesIcon class="w-4 h-4" />
          {{ t('pro.badge') }}
        </span>
        <h1 class="text-3xl md:text-4xl font-bold tracking-tight max-w-2xl">
          {{ t('pro.title') }}
        </h1>
        <p class="text-sky-100/90 text-base md:text-lg max-w-2xl leading-relaxed">
          {{ t('pro.subtitle') }}
        </p>
        <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="#contact"
            class="inline-flex items-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-brand-dark font-semibold px-6 py-2.5 text-sm shadow-sm transition-colors">
            <EnvelopeIcon class="w-4 h-4" />
            <span>{{ t('pro.ctaPrimary') }}</span>
          </a>
          <a
            v-if="BOOKING_URL"
            :href="BOOKING_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full border border-amber-400/70 text-amber-300 hover:bg-amber-400/15 font-medium px-6 py-2.5 text-sm transition-colors">
            <CalendarDaysIcon class="w-4 h-4" />
            <span>{{ t('pro.bookCall') }}</span>
          </a>
          <RouterLink
            to="/"
            class="inline-flex items-center gap-2 rounded-full border border-white/30 hover:bg-white/10 text-white font-medium px-6 py-2.5 text-sm transition-colors">
            <span>{{ t('pro.ctaSecondary') }}</span>
          </RouterLink>
        </div>
      </div>
    </header>

    <main class="flex-1 flex flex-col gap-12 px-4 py-10 max-w-screen-lg mx-auto w-full">
      <section id="services" class="scroll-mt-20">
        <CommonContainer>
          <SubTitle>
            <template #icon>
              <BriefcaseIcon class="h-6 w-6" />
            </template>
            {{ t('pro.servicesTitle') }}
          </SubTitle>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card v-for="service in services" :key="service.key">
              <div class="p-6 flex flex-col gap-4 h-full">
                <div class="flex items-center gap-3">
                  <div class="p-2.5 rounded-xl bg-sky-50 text-brand ring-1 ring-inset ring-sky-700/15">
                    <component :is="service.icon" class="w-6 h-6" />
                  </div>
                  <SubHeader class="text-brand">
                    {{ service.title }}
                  </SubHeader>
                </div>
                <p class="text-slate-600 text-sm leading-relaxed flex-1">
                  {{ service.description }}
                </p>
                <div class="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                  <span
                    v-for="tag in service.tags"
                    :key="tag"
                    class="inline-flex items-center rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-brand-hover ring-1 ring-inset ring-sky-700/15">
                    {{ tag }}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </CommonContainer>
      </section>

      <section id="process" class="scroll-mt-20">
        <CommonContainer>
          <SubTitle>
            <template #icon>
              <SparklesIcon class="h-6 w-6" />
            </template>
            {{ t('pro.processTitle') }}
          </SubTitle>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Card v-for="step in processSteps" :key="step.key">
              <div class="p-6 flex flex-col gap-2.5">
                <SubHeader class="text-brand text-lg">
                  {{ step.title }}
                </SubHeader>
                <p class="text-slate-600 text-sm leading-relaxed">
                  {{ step.description }}
                </p>
              </div>
            </Card>
          </div>
        </CommonContainer>
      </section>

      <section id="contact" class="scroll-mt-20">
        <CommonContainer>
          <SubTitle>
            <template #icon>
              <EnvelopeIcon class="h-6 w-6" />
            </template>
            {{ t('pro.contactTitle') }}
          </SubTitle>
          <p class="text-slate-600 leading-relaxed">
            {{ t('pro.contactSubtitle') }}
          </p>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <Card class="lg:col-span-2">
              <div class="p-6 w-full">
                <div v-if="submitted" class="flex flex-col gap-4">
                  <div class="flex items-start gap-3 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-900">
                    <CheckCircleIcon class="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                    <div class="flex flex-col gap-1">
                      <p class="font-semibold">{{ t('pro.form.sentTitle') }}</p>
                      <p class="text-sm text-emerald-800">{{ t('pro.form.sentDescription') }}</p>
                    </div>
                  </div>
                  <pre class="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-700 whitespace-pre-wrap font-sans">{{ formattedSummary }}</pre>
                  <div class="flex flex-wrap gap-3">
                    <button
                      type="button"
                      class="cursor-pointer inline-flex items-center gap-2 rounded-lg bg-brand hover:bg-brand-hover text-white font-medium px-4 py-2 text-sm transition-colors"
                      @click="copySummary">
                      <ClipboardDocumentIcon class="w-4 h-4" />
                      <span>{{ copied ? t('pro.form.copied') : t('pro.form.copyMessage') }}</span>
                    </button>
                    <button
                      type="button"
                      class="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium px-4 py-2 text-sm transition-colors"
                      @click="resetForm">
                      <span>{{ t('pro.form.reset') }}</span>
                    </button>
                  </div>
                </div>

                <form v-else class="flex flex-col gap-4" novalidate @submit.prevent="handleSubmit">
                  <input
                    v-model="form.website"
                    type="text"
                    name="website"
                    tabindex="-1"
                    autocomplete="off"
                    aria-hidden="true"
                    class="hidden">
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label class="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
                      <span>{{ t('pro.form.name') }} *</span>
                      <input
                        v-model="form.name"
                        type="text"
                        required
                        :placeholder="t('pro.form.namePlaceholder')"
                        class="rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand">
                    </label>
                    <label class="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
                      <span>{{ t('pro.form.email') }} *</span>
                      <input
                        v-model="form.email"
                        type="email"
                        required
                        :placeholder="t('pro.form.emailPlaceholder')"
                        class="rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand">
                    </label>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label class="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
                      <span>{{ t('pro.form.company') }}</span>
                      <input
                        v-model="form.company"
                        type="text"
                        :placeholder="t('pro.form.companyPlaceholder')"
                        class="rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand">
                    </label>
                    <label class="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
                      <span>{{ t('pro.form.service') }}</span>
                      <select
                        v-model="form.service"
                        class="rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand">
                        <option
                          v-for="option in serviceOptions"
                          :key="option.value"
                          :value="option.value">
                          {{ option.label }}
                        </option>
                      </select>
                    </label>
                  </div>

                  <label class="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
                    <span>{{ t('pro.form.message') }} *</span>
                    <textarea
                      v-model="form.message"
                      rows="5"
                      required
                      :placeholder="t('pro.form.messagePlaceholder')"
                      class="rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand resize-y" />
                  </label>

                  <p v-if="formError" role="alert" class="text-sm text-red-600 font-medium">
                    {{ formError }}
                  </p>

                  <div
                    v-if="sendError"
                    role="alert"
                    class="flex flex-col gap-3 rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-950">
                    <p>{{ t('pro.form.sendError') }}</p>
                    <div class="flex flex-wrap gap-2">
                      <a
                        :href="mailtoHref"
                        class="inline-flex items-center gap-1.5 rounded-lg bg-brand hover:bg-brand-hover text-white font-medium px-3.5 py-1.5 text-xs transition-colors">
                        <EnvelopeIcon class="w-4 h-4" />
                        <span>{{ t('pro.form.openMailClient') }}</span>
                      </a>
                      <button
                        type="button"
                        class="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-medium px-3.5 py-1.5 text-xs transition-colors"
                        @click="copySummary">
                        <ClipboardDocumentIcon class="w-4 h-4" />
                        <span>{{ copied ? t('pro.form.copied') : t('pro.form.copyMessage') }}</span>
                      </button>
                    </div>
                  </div>

                  <div class="pt-1">
                    <button
                      type="submit"
                      :disabled="sending"
                      class="cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-brand-dark font-semibold px-6 py-2.5 text-sm shadow-sm transition-colors">
                      <PaperAirplaneIcon class="w-4 h-4" />
                      <span>{{ sending ? t('pro.form.sending') : t('pro.form.submit') }}</span>
                    </button>
                  </div>
                </form>
              </div>
            </Card>

            <Card>
              <div class="p-6 flex flex-col gap-4 w-full">
                <SubHeader class="text-brand pb-2 border-b border-slate-100">
                  {{ t('pro.directContactTitle') }}
                </SubHeader>
                <a
                  :href="`mailto:${CONTACT_EMAIL}`"
                  class="flex items-center gap-3 text-sm text-slate-700 hover:text-brand transition-colors">
                  <EnvelopeIcon class="w-5 h-5 text-amber-700 shrink-0" />
                  <span class="break-all">{{ CONTACT_EMAIL }}</span>
                </a>
                <a
                  :href="CONTACT_PHONE_HREF"
                  class="flex items-center gap-3 text-sm text-slate-700 hover:text-brand transition-colors">
                  <PhoneIcon class="w-5 h-5 text-amber-700 shrink-0" />
                  <span>{{ CONTACT_PHONE_DISPLAY }}</span>
                </a>
                <div class="flex flex-col gap-2 pt-2 border-t border-slate-100">
                  <a
                    v-if="BOOKING_URL"
                    :href="BOOKING_URL"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-brand-dark font-semibold px-4 py-2 text-sm transition-colors">
                    <CalendarDaysIcon class="w-4 h-4" />
                    <span>{{ t('pro.bookCall') }}</span>
                  </a>
                  <a
                    :href="LINKEDIN_URL"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-50 text-brand font-medium px-4 py-2 text-sm transition-colors">
                    LinkedIn
                  </a>
                  <a
                    :href="GITHUB_URL"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-50 text-brand font-medium px-4 py-2 text-sm transition-colors">
                    GitHub
                  </a>
                  <button
                    type="button"
                    class="cursor-pointer inline-flex items-center justify-center gap-2 rounded-lg bg-brand hover:bg-brand-hover text-white font-medium px-4 py-2 text-sm transition-colors"
                    @click="downloadCV">
                    <ArrowDownTrayIcon class="w-4 h-4" />
                    <span>{{ t('footer.downloadCv') }}</span>
                  </button>
                </div>
              </div>
            </Card>
          </div>
        </CommonContainer>
      </section>
    </main>

    <footer class="mt-8 bg-brand text-white">
      <div class="max-w-screen-lg mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-sky-100/70">
        <span>© {{ currentYear }} Léo Garcia Canelo. {{ t('footer.rights') }}</span>
        <RouterLink to="/mentions-legales" class="hover:text-white underline-offset-4 hover:underline transition-colors">
          {{ t('footer.legal') }}
        </RouterLink>
      </div>
    </footer>
  </div>
</template>
