<script setup lang="ts">
import { ref } from 'vue'
import type { ISourceOptions } from '@tsparticles/engine'

const options = ref<ISourceOptions>({
  background: { color: { value: '#0a0a14' } },
  fpsLimit: 60,
   particles: {
        number: { value: 60, density: { enable: true } },
        color: { value: '#C8BCFF' },
        opacity: { value: 0.8 },
        size: { value: { min: 1.2, max: 2.8 } },
        links: { enable: true, color: '#8B6CFF', distance: 135, opacity: 0.4, width: 1 },
        move: { enable: reduce.value !== 'reduce', speed: 0.6, outModes: { default: 'bounce' } },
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