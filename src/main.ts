import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { inject } from '@vercel/analytics';

import App from './App.vue'
import router from './router'
import { i18n } from './i18n'

import './assets/main.css'

import SubTitle from './components/SubTitle.vue'
import SubHeader from './components/SubHeader.vue'

const app = createApp(App)


app.component('SubTitle', SubTitle)
app.component('SubHeader', SubHeader)

app.use(createPinia())
app.use(router)
app.use(i18n)

if (typeof document !== 'undefined') {
  document.documentElement.lang = i18n.global.locale.value
}

// ImageKitId: 7gl7a1msg

app.mount('#app')


inject()
