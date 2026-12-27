import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import router from './router'
import Particles from '@tsparticles/vue3'
import { loadSlim } from '@tsparticles/slim'
import type { Engine } from '@tsparticles/engine'
import '@/assets/styles/main.scss'

const app = createApp(App)

app.use(createPinia())
app.use(router)

// Inicialización global del motor de partículas
app.use(Particles, {
  init: async (engine: Engine) => {
    await loadSlim(engine)
  },
})

app.mount('#app')