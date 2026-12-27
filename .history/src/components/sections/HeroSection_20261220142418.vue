<script setup lang="ts">
import { ref } from 'vue'
import type { ISourceOptions } from '@tsparticles/engine'

const options = ref<ISourceOptions>({
  background: { color: { value: '#0a0a14' } },
  fpsLimit: 60,
  particles: {
    color: { value: '#ffffff' },
    links: {
      color: '#ffffff',
      distance: 150,
      enable: true,
      opacity: 0.5,
      width: 1,
    },
    collisions: { enable: true },
    move: {
      direction: 'none',
      enable: true,
      outModes: { default: 'bounce' },
      random: false,
      speed: 2,
      straight: false,
    },
      "number": {
      "value": 80,
      "density": {
        "enable": true,
        "value_area": 800
      },
    opacity: { value: 0.5 },
    shape: { type: 'circle' },
    size: { value: { min: 1, max: 5 } },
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