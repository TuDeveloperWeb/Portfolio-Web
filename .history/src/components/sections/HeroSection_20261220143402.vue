<script setup lang="ts">
import { computed } from 'vue'
import type { ISourceOptions } from '@tsparticles/engine'
import { usePreferredReducedMotion } from '@vueuse/core'
import { useTypewriter } from '../../composables/useTypewriter'

const reduce = usePreferredReducedMotion()

const { text } = useTypewriter([
  'Data Base Administrator',
  'Desarrollador Web',
  'Ingeniero de Sistemas',
])

const options = computed<ISourceOptions>(() => ({
  fullScreen: { enable: false },
  background: { color: { value: 'transparent' } },
  fpsLimit: 60,
  detectRetina: true,
  particles: {
    color: { value: '#C8BCFF' },
    links: { enable: true, color: '#8B6CFF', distance: 135, opacity: 0.4, width: 1 },
    move: {
      enable: reduce.value !== 'reduce',
      speed: 0.6,
      direction: 'none',
      outModes: { default: 'bounce' },
    },
    number: { value: 60, density: { enable: true, area: 800 } },
    opacity: { value: 0.8 },
    size: { value: { min: 1.2, max: 2.8 } },
  },
  interactivity: {
    events: { onHover: { enable: true, mode: 'grab' } },
    modes: { grab: { distance: 180, links: { opacity: 0.8, color: '#22D3EE' } } },
  },
}))
</script>

<template>
  <section id="inicio" class="hero">
    <div class="hero__particles">
      <vue-particles id="hero-particles" :options="options" />
    </div>

    <div class="hero__content">
      <p class="hero__greeting">Hola</p>
      <h1 class="hero__title">Mi nombre es Oscar Añamaco</h1>
      <p class="hero__role">
        Soy <span class="hero__typed">{{ text }}</span><span class="hero__cursor" aria-hidden="true" />
      </p>

      <div class="hero__actions">
        <a class="hero__button hero__button--primary" href="#resumen">Conóceme</a>
        <a class="hero__button hero__button--ghost" href="#portafolio">Ver portafolio</a>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.hero {
  position: relative;
  min-height: 100vh;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: var(--color-bg);

  &__particles {
    position: absolute;
    inset: 0;

    :deep(#hero-particles) {
      width: 100%;
      height: 100%;
    }
  }

  &__content {
    position: relative;
    z-index: 1;
    padding: 0 1.5rem;
    text-align: center;
  }

  &__greeting {
    margin: 0;
    font-size: clamp(1.5rem, 3vw, 2.1rem);
    font-weight: 300;
  }

  &__title {
    margin: 0.4rem 0;
    font-family: var(--font-heading);
    font-size: clamp(2rem, 6vw, 3.75rem);
    line-height: 1.1;
    letter-spacing: -0.02em;
  }

  &__role {
    margin: 0;
    min-height: 3.25rem;
    font-size: clamp(1.4rem, 3vw, 2.1rem);
    font-weight: 300;
  }

  &__typed {
    font-family: var(--font-heading);
    font-weight: 700;
    color: var(--color-accent);
  }

  &__cursor {
    display: inline-block;
    width: 3px;
    height: 0.9em;
    margin-left: 4px;
    vertical-align: -0.08em;
    background: var(--color-accent);
    animation: hero-blink 1s steps(1) infinite;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
    margin-top: 1.75rem;
  }

  &__button {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 1.75rem;
    border-radius: 12px;
    font-weight: 600;
    text-decoration: none;
    transition: transform 0.2s;

    &:hover { transform: translateY(-2px); }

    &--primary { background: var(--color-accent); color: var(--color-bg); }
    &--ghost { border: 1px solid var(--color-violet); color: var(--color-text); }
  }
}

@keyframes hero-blink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .hero__cursor { animation: none; }
}
</style>