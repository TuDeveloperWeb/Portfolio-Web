<script setup lang="ts">
import { ref } from 'vue'
import type { ISourceOptions } from '@tsparticles/engine'

const options = ref<ISourceOptions>({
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
})
</script>

<template>
  <section class="hero">
    <vue-particles id="tsparticles" :options="options" />
    <div class="hero-content">
      <!-- tu contenido -->
    </div>
  </section>
</template>