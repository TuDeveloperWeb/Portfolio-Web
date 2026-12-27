<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { aboutTabs } from '@/data/about'
import profilePhoto from '@/assets/images/profile.jpg'

const activeId = ref(aboutTabs[0].id)
const active = computed(
  () => aboutTabs.find((tab) => tab.id === activeId.value) ?? aboutTabs[0],
)
</script>

<template>
  <section id="resumen" class="resume">
    <div class="resume__container">
      <div class="resume__info">
        <span class="resume__eyebrow">Sobre mí</span>
        <h2 class="resume__title">Oscar Añamaco Ruiz</h2>
        <p class="resume__subtitle">Ingeniero de Sistemas · Desarrollo de aplicaciones web</p>

        <div class="resume__card">
          <div class="resume__tabs" role="tablist" aria-label="Información sobre mí">
            <button
              v-for="tab in aboutTabs"
              :id="`tab-${tab.id}`"
              :key="tab.id"
              class="resume__tab"
              :class="{ 'resume__tab--active': tab.id === activeId }"
              role="tab"
              type="button"
              :aria-selected="tab.id === activeId"
              :aria-controls="`panel-${tab.id}`"
              @click="activeId = tab.id"
            >
              {{ tab.label }}
            </button>
          </div>

          <p
            :id="`panel-${active.id}`"
            class="resume__text"
            role="tabpanel"
            :aria-labelledby="`tab-${active.id}`"
          >
            {{ active.text }}
          </p>
        </div>

        <div class="resume__actions">
          <a
            class="resume__button resume__button--primary"
            href="/cv/Oscar-Anamaco-CV.pdf"
            download
          >
            Descargar CV
            <Icon icon="mdi:download" width="18" height="18" aria-hidden="true" />
          </a>
          <a class="resume__button resume__button--ghost" href="#portafolio">Ver portafolio</a>
        </div>
      </div>

      <div class="resume__photo-wrap">
        <img
          class="resume__photo"
          :src="profilePhoto"
          alt="Foto de Oscar Añamaco"
          width="340"
          height="340"
        />
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.resume {
  padding: 6rem 1.5rem;
  background: var(--color-bg-alt);
  color: var(--color-text);

  &__container {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 3rem;
    max-width: 1120px;
    margin: 0 auto;
  }

  &__info {
    flex: 1 1 520px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  &__eyebrow {
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--color-accent);
  }

  &__title {
    margin: 0;
    font-family: var(--font-heading);
    font-size: clamp(2rem, 5vw, 3.25rem);
    line-height: 1.05;
    letter-spacing: -0.02em;
    color: var(--color-heading);
  }

  &__subtitle {
    margin: 0;
    font-family: var(--font-heading);
    font-size: 1.25rem;
    color: var(--color-muted);
  }

  &__card {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 1.5rem;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 20px;
  }

  &__tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  &__tab {
    min-height: 44px;
    padding: 0 1.25rem;
    font: inherit;
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--color-text);
    background: transparent;
    border: 1px solid var(--color-border);
    border-radius: 10px;
    cursor: pointer;
    transition: background 0.2s, color 0.2s, border-color 0.2s;

    &:hover { border-color: var(--color-accent); }

    &--active {
      color: var(--color-bg);
      background: var(--color-accent);
      border-color: var(--color-accent);
    }
  }

  &__text {
    margin: 0;
    min-height: 7rem;
    font-size: 1.05rem;
    line-height: 1.65;
    color: var(--color-text);
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
  }

  &__button {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    min-height: 44px;
    padding: 0 1.75rem;
    font-weight: 600;
    text-decoration: none;
    border-radius: 12px;
    transition: transform 0.2s;

    &:hover { transform: translateY(-2px); }

    &--primary {
      color: var(--color-bg);
      background: var(--color-accent);
    }

    &--ghost {
      color: var(--color-text);
      border: 1px solid var(--color-violet);
    }
  }

  &__photo-wrap {
    flex: 0 0 auto;
    margin: 0 auto;
    padding: 0.75rem;
    border: 2px solid var(--color-accent);
    border-radius: 50%;
    box-shadow: 0 0 0 10px rgba(139, 108, 255, 0.12);
  }

  &__photo {
    display: block;
    width: min(340px, 70vw);
    aspect-ratio: 1 / 1;
    object-fit: cover;
    border-radius: 50%;
  }
}
</style>