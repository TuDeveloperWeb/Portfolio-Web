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
    color: { value: ['#B8AAFF', '#8B7CF0', '#C8BCFF'] },
    links: {
      enable: true,
      color: '#4A3F9E',
      distance: 170,
      opacity: 0.28,
      width: 1,
      triangles: { enable: false },
    },
    move: {
      enable: reduce.value !== 'reduce',
      speed: 0.35,
      direction: 'none',
      random: true,
      straight: false,
      outModes: { default: 'bounce' },
    },
    number: { value: 55, density: { enable: true, area: 900 } },
    opacity: { value: { min: 0.4, max: 0.85 } },
    size: { value: { min: 1, max: 3 } },
    shape: { type: 'circle' },
  },
  interactivity: {
    events: { onHover: { enable: true, mode: 'grab' } },
    modes: { grab: { distance: 170, links: { opacity: 0.6, color: '#22D3EE' } } },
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
        <a class="hero__button hero__button--primary" href="#resumen">
          Conóceme
          <svg class="hero__arrow" viewBox="0 0 24 24" width="16" height="16" fill="none"
               stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"
               aria-hidden="true">
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </a>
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
  color: #fff;
  background:
    radial-gradient(ellipse 55% 45% at 50% 50%, rgba(38, 28, 82, 0.9) 0%, rgba(20, 15, 44, 0.6) 45%, transparent 100%),
    #07070d;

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
    font-size: clamp(1.5rem, 3vw, 2rem);
    font-weight: 300;
  }

  &__title {
    margin: 0.3rem 0;
    font-family: var(--font-heading);
    font-size: clamp(2rem, 5.2vw, 3.4rem);
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.02em;
  }

  &__role {
    margin: 0;
    min-height: 3rem;
    font-size: clamp(1.4rem, 3vw, 2rem);
    font-weight: 300;
  }

  &__typed {
    font-family: var(--font-heading);
    font-weight: 700;
    color: #22d3ee;
  }

  &__cursor {
    display: inline-block;
    width: 2px;
    height: 1em;
    margin-left: 3px;
    vertical-align: -0.12em;
    background: #22d3ee;
    animation: hero-blink 1s steps(1) infinite;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
    margin-top: 2.25rem;
  }

  &__button {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    min-height: 44px;
    padding: 0 1.5rem;
    border-radius: 10px;
    font-size: 0.95rem;
    font-weight: 600;
    text-decoration: none;
    transition: transform 0.2s, box-shadow 0.2s;

    &:hover { transform: translateY(-2px); }

    &--primary {
      background: #22d3ee;
      color: #07070d;
      &:hover { box-shadow: 0 6px 20px rgba(34, 211, 238, 0.3); }
    }

    &--ghost {
      background: rgba(10, 8, 24, 0.9);
      border: 1px solid #5b44c9;
      color: #fff;
      &:hover { border-color: #8b6cff; }
    }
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