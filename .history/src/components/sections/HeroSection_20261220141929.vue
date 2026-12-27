<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { initParticlesEngine } from '@tsparticles/vue3'
import { loadSlim } from '@tsparticles/slim'
import type { ISourceOptions } from '@tsparticles/engine'

const isReady = ref(false)

// Inicializar el motor de partículas
const initEngine = async () => {
  await initParticlesEngine(async (engine) => {
    await loadSlim(engine)
  })
  isReady.value = true
}

onMounted(() => {
  initEngine()
})

const options: ISourceOptions = {
  background: { color: { value: '#0a0a14' } },
  fpsLimit: 60,
  particles: {
    color: { value: '#00e5ff' },
    links: {
      color: '#00e5ff',
      distance: 150,
      enable: true,
      opacity: 0.25,
      width: 1
    },
    move: {
      enable: true,
      speed: 1.2,
      direction: 'none',
      outModes: { default: 'out' }
    },
    number: {
      value: 80,
      density: { enable: true, area: 800 }
    },
    opacity: { value: 0.5 },
    size: { value: { min: 1, max: 3 } }
  },
  interactivity: {
    events: {
      onHover: { enable: true, mode: 'grab' }
    },
    modes: {
      grab: { distance: 150, links: { opacity: 0.5 } }
    }
  },
  detectRetina: true
}
</script>

<template>
  <section class="hero">
    <!-- Solo renderiza cuando el engine está listo -->
    <vue-particles
      v-if="isReady"
      id="tsparticles"
      :options="options"
    />

    <div class="hero-content">
      <p class="hero-greeting">Hola</p>
      <h1 class="hero-title">Mi nombre es Oscar Añamaco</h1>
      <p class="hero-subtitle">
        Soy <span class="highlight">Desarrollador</span>
      </p>
      <div class="hero-actions">
        <a href="#about" class="btn btn-primary">Conóceme ↓</a>
        <a href="#portfolio" class="btn btn-secondary">Ver portafolio</a>
      </div>
    </div>
  </section>
</template>