<script setup lang="ts">
import { computed, ref } from 'vue'
import { mdiChevronLeft, mdiChevronRight, mdiEye, mdiGithub } from '@mdi/js'
import project1 from '@/assets/images/project1.png'
import project2 from '@/assets/images/project2.png'
import project3 from '@/assets/images/project3.png'

/* ---------- Tipos ---------- */
type ProjectKind = 'empresa' | 'personal'

interface Project {
  id: string
  kind: ProjectKind
  title: string
  /** Nombre de la empresa (solo proyectos de empresa) */
  company?: string
  /** Texto corto que se ve en el reverso de la tarjeta */
  summary: string
  /** Para qué sirve y qué problema resuelve (empresa) */
  purpose?: string
  /** Qué parte me tocó a mí, incluido el levantamiento de requerimientos si lo hice (empresa) */
  role?: string
  /** Módulos que realicé (empresa) o funcionalidades (personal) */
  modules: string[]
  /** Qué cambió gracias al proyecto: solo resultados ciertos (empresa) */
  result?: string
  tech: string[]
  /** Imagen de la tarjeta */
  cover: string
  /** Imágenes del carrusel de la vista previa */
  images: string[]
  /** Repositorio de GitHub (solo proyectos personales) */
  repo?: string
}

/* ---------- Datos ---------- */
const projects: Project[] = [
  // ----- Proyectos realizados en empresas (sin código: solo vista previa) -----
  {
    id: 'ventas',
    kind: 'empresa',
    title: 'Sistema de Gestión de Ventas',
    company: '[Empresa 1]',
    summary: '[Resumen de una línea de lo que se hizo]',
    purpose: '[Para qué sirve el sistema y qué problema resolvía en la empresa]',
    role: '[Qué parte te tocó a ti. Ej.: participé en el levantamiento de requerimientos con el área X y desarrollé los módulos Y y Z]',
    modules: ['[Módulo que desarrollé 1]', '[Módulo que desarrollé 2]', '[Módulo que desarrollé 3]'],
    result: '[Qué cambió para los usuarios. Ej.: el equipo dejó de usar Excel y pasó a registrar todo en el sistema]',
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
    cover: project1,
    images: [project1, project2, project3],
  },
  {
    id: 'empresa-2',
    kind: 'empresa',
    title: '[Nombre del proyecto]',
    company: '[Empresa 2]',
    summary: '[Resumen de una línea de lo que se hizo]',
    purpose: '[Para qué sirve el sistema y qué problema resolvía en la empresa]',
    role: '[Qué parte te tocó a ti]',
    modules: ['[Módulo que desarrollé 1]', '[Módulo que desarrollé 2]', '[Módulo que desarrollé 3]'],
    result: '[Qué cambió para los usuarios]',
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
    cover: project2,
    images: [project2, project3, project1],
  },
  {
    id: 'empresa-3',
    kind: 'empresa',
    title: '[Nombre del proyecto]',
    company: '[Empresa 3]',
    summary: '[Resumen de una línea de lo que se hizo]',
    purpose: '[Para qué sirve el sistema y qué problema resolvía en la empresa]',
    role: '[Qué parte te tocó a ti]',
    modules: ['[Módulo que desarrollé 1]', '[Módulo que desarrollé 2]', '[Módulo que desarrollé 3]'],
    result: '[Qué cambió para los usuarios]',
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
    cover: project3,
    images: [project3, project1, project2],
  },

  // ----- Proyectos personales (vista previa + GitHub) -----
  {
    id: 'personal-1',
    kind: 'personal',
    title: 'Proyecto 2',
    summary: '[Resumen corto del proyecto]',
    modules: ['[Funcionalidad 1]', '[Funcionalidad 2]', '[Funcionalidad 3]'],
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
    cover: project2,
    images: [project2, project3],
    repo: 'https://github.com/[tu-usuario]/[repositorio]',
  },
  {
    id: 'personal-2',
    kind: 'personal',
    title: 'Proyecto 3',
    summary: '[Resumen corto del proyecto]',
    modules: ['[Funcionalidad 1]', '[Funcionalidad 2]', '[Funcionalidad 3]'],
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
    cover: project3,
    images: [project3, project1],
    repo: 'https://github.com/[tu-usuario]/[repositorio]',
  },
  {
    id: 'personal-3',
    kind: 'personal',
    title: '[Nombre del proyecto]',
    summary: '[Resumen corto del proyecto]',
    modules: ['[Funcionalidad 1]', '[Funcionalidad 2]', '[Funcionalidad 3]'],
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
    cover: project1,
    images: [project1, project2],
    repo: 'https://github.com/[tu-usuario]/[repositorio]',
  },
  {
    id: 'personal-4',
    kind: 'personal',
    title: '[Nombre del proyecto]',
    summary: '[Resumen corto del proyecto]',
    modules: ['[Funcionalidad 1]', '[Funcionalidad 2]', '[Funcionalidad 3]'],
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
    cover: project2,
    images: [project2, project3],
    repo: 'https://github.com/[tu-usuario]/[repositorio]',
  },
  {
    id: 'personal-5',
    kind: 'personal',
    title: '[Nombre del proyecto]',
    summary: '[Resumen corto del proyecto]',
    modules: ['[Funcionalidad 1]', '[Funcionalidad 2]', '[Funcionalidad 3]'],
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
    cover: project3,
    images: [project3, project1],
    repo: 'https://github.com/[tu-usuario]/[repositorio]',
  },
  {
    id: 'personal-6',
    kind: 'personal',
    title: '[Nombre del proyecto]',
    summary: '[Resumen corto del proyecto]',
    modules: ['[Funcionalidad 1]', '[Funcionalidad 2]', '[Funcionalidad 3]'],
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
    cover: project1,
    images: [project1, project2],
    repo: 'https://github.com/[tu-usuario]/[repositorio]',
  },
]

/* ---------- Pestañas: Todos / En empresas / Personales ---------- */
type Tab = 'todos' | ProjectKind

const activeTab = ref<Tab>('todos')

const countOf = (kind: ProjectKind) => projects.filter((p) => p.kind === kind).length

const tabs: Array<{ id: Tab; label: string; count: number }> = [
  { id: 'todos', label: 'Todos', count: projects.length },
  { id: 'empresa', label: 'En empresas', count: countOf('empresa') },
  { id: 'personal', label: 'Personales', count: countOf('personal') },
]

const allBlocks = [
  {
    kind: 'empresa' as const,
    title: 'Proyectos en empresas',
    hint: 'Módulos y sistemas en los que trabajé dentro de cada empresa.',
    items: projects.filter((p) => p.kind === 'empresa'),
  },
  {
    kind: 'personal' as const,
    title: 'Proyectos personales',
    hint: 'Proyectos propios, con el código disponible en GitHub.',
    items: projects.filter((p) => p.kind === 'personal'),
  },
]

// "Todos" muestra los dos bloques; las otras pestañas, solo el suyo
const blocks = computed(() =>
  allBlocks.filter((block) => activeTab.value === 'todos' || block.kind === activeTab.value),
)

/* ---------- Tarjeta que se voltea ---------- */
// En pantallas con mouse se voltea con hover o con el foco del teclado (solo CSS).
// En pantallas táctiles no hay hover, así que un toque la voltea.
const flippedId = ref<string | null>(null)

const onCardClick = (project: Project, event: MouseEvent) => {
  if (!window.matchMedia('(hover: none)').matches) return
  if ((event.target as HTMLElement).closest('a, button')) return
  flippedId.value = flippedId.value === project.id ? null : project.id
}

/* ---------- Vista previa: ventana con carrusel ---------- */
const dialogRef = ref<HTMLDialogElement | null>(null)
const current = ref<Project | null>(null)
const slide = ref(0)

const openPreview = (project: Project) => {
  current.value = project
  slide.value = 0
  dialogRef.value?.showModal()
}

const closePreview = () => dialogRef.value?.close()

const next = () => {
  if (!current.value) return
  slide.value = (slide.value + 1) % current.value.images.length
}

const prev = () => {
  if (!current.value) return
  const total = current.value.images.length
  slide.value = (slide.value - 1 + total) % total
}

// Un clic en el fondo oscuro (el propio <dialog>) lo cierra
const onDialogClick = (event: MouseEvent) => {
  if (event.target === dialogRef.value) closePreview()
}
</script>

<template>
  <section id="portafolio" class="portfolio">
    <div class="portfolio__container">
      <header class="portfolio__header">
        <span class="portfolio__eyebrow">Portafolio</span>
        <h2 class="portfolio__title">Proyectos</h2>
      </header>

      <div class="portfolio__filters" role="group" aria-label="Tipo de proyecto">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          class="portfolio__filter"
          :class="{ 'portfolio__filter--active': tab.id === activeTab }"
          type="button"
          :aria-pressed="tab.id === activeTab"
          @click="activeTab = tab.id"
        >
          {{ tab.label }}
          <span class="portfolio__count">{{ tab.count }}</span>
        </button>
      </div>

      <section
        v-for="block in blocks"
        :key="block.kind"
        class="portfolio__group"
        :aria-labelledby="`group-${block.kind}`"
      >
        <header class="portfolio__group-header">
          <h3 :id="`group-${block.kind}`" class="portfolio__group-title">{{ block.title }}</h3>
          <p class="portfolio__group-hint">{{ block.hint }}</p>
        </header>

        <ul class="portfolio__grid">
          <li
            v-for="project in block.items"
            :key="project.id"
            class="portfolio__card"
            :class="{ 'portfolio__card--flipped': flippedId === project.id }"
            @click="onCardClick(project, $event)"
          >
            <div class="portfolio__flip">
              <!-- Frente -->
              <div class="portfolio__face portfolio__face--front">
                <img class="portfolio__image" :src="project.cover" :alt="`Imagen de ${project.title}`" />
                <span class="portfolio__badge">{{ project.company ?? 'Personal' }}</span>
                <div class="portfolio__overlay-title">{{ project.title }}</div>
              </div>

              <!-- Reverso -->
              <div class="portfolio__face portfolio__face--back">
                <span class="portfolio__kind">
                  {{ project.kind === 'empresa' ? project.company : 'Proyecto personal' }}
                </span>
                <h4 class="portfolio__project-title">{{ project.title }}</h4>
                <p class="portfolio__description">{{ project.summary }}</p>

                <div class="portfolio__actions">
                  <button
                    class="portfolio__button portfolio__button--primary"
                    type="button"
                    @click="openPreview(project)"
                  >
                    <svg class="portfolio__icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path :d="mdiEye" />
                    </svg>
                    Visualizar
                  </button>

                  <a
                    v-if="project.repo"
                    class="portfolio__button portfolio__button--ghost"
                    :href="project.repo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg class="portfolio__icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path :d="mdiGithub" />
                    </svg>
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </section>
    </div>

    <!-- Vista previa del proyecto -->
    <dialog
      ref="dialogRef"
      class="portfolio__dialog"
      aria-label="Vista previa del proyecto"
      @click="onDialogClick"
      @keydown.left="prev"
      @keydown.right="next"
    >
      <div v-if="current" class="portfolio__viewer">
        <div class="portfolio__carousel">
          <img
            class="portfolio__slide"
            :src="current.images[slide]"
            :alt="`${current.title}: imagen ${slide + 1} de ${current.images.length}`"
          />

          <template v-if="current.images.length > 1">
            <button
              class="portfolio__nav portfolio__nav--prev"
              type="button"
              aria-label="Imagen anterior"
              @click="prev"
            >
              <svg class="portfolio__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path :d="mdiChevronLeft" />
              </svg>
            </button>
            <button
              class="portfolio__nav portfolio__nav--next"
              type="button"
              aria-label="Imagen siguiente"
              @click="next"
            >
              <svg class="portfolio__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path :d="mdiChevronRight" />
              </svg>
            </button>

            <div class="portfolio__dots">
              <button
                v-for="(_, index) in current.images"
                :key="index"
                class="portfolio__dot"
                type="button"
                :aria-label="`Ir a la imagen ${index + 1}`"
                :aria-current="index === slide"
                @click="slide = index"
              >
                <span class="portfolio__dot-mark" :class="{ 'portfolio__dot-mark--active': index === slide }" />
              </button>
            </div>
          </template>
        </div>

        <div class="portfolio__info">
          <div class="portfolio__info-top">
            <span class="portfolio__kind">
              {{ current.kind === 'empresa' ? current.company : 'Proyecto personal' }}
            </span>
            <button class="portfolio__close" type="button" @click="closePreview">Cerrar</button>
          </div>

          <h3 class="portfolio__info-title">{{ current.title }}</h3>
          <p class="portfolio__info-text">{{ current.summary }}</p>

          <template v-if="current.purpose">
            <h4 class="portfolio__subtitle">Finalidad</h4>
            <p class="portfolio__detail">{{ current.purpose }}</p>
          </template>

          <template v-if="current.role">
            <h4 class="portfolio__subtitle">Mi rol</h4>
            <p class="portfolio__detail">{{ current.role }}</p>
          </template>

          <h4 class="portfolio__subtitle">
            {{ current.kind === 'empresa' ? 'Módulos que desarrollé' : 'Funcionalidades' }}
          </h4>
          <ul class="portfolio__modules">
            <li v-for="module in current.modules" :key="module">{{ module }}</li>
          </ul>

          <template v-if="current.result">
            <h4 class="portfolio__subtitle">Resultado</h4>
            <p class="portfolio__detail">{{ current.result }}</p>
          </template>

          <ul class="portfolio__tech" aria-label="Tecnologías aplicadas">
            <li v-for="(tech, index) in current.tech" :key="index" class="portfolio__chip">{{ tech }}</li>
          </ul>

          <a
            v-if="current.repo"
            class="portfolio__button portfolio__button--ghost portfolio__button--inline"
            :href="current.repo"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg class="portfolio__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path :d="mdiGithub" />
            </svg>
            Ver en GitHub
          </a>
        </div>
      </div>
    </dialog>
  </section>
</template>

<style scoped lang="scss">
.portfolio {
  padding: 6rem 1.5rem;
  background: var(--color-bg);
  color: var(--color-text);

  &__container {
    display: flex;
    flex-direction: column;
    gap: 3.5rem;
    max-width: 1120px;
    margin: 0 auto;
  }

  &__header {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    text-align: center;
  }

  &__eyebrow {
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--color-accent);
  }

  &__title {
    margin: 0;
    font-family: var(--font-heading);
    font-size: clamp(2rem, 5vw, 2.75rem);
    letter-spacing: -0.02em;
    color: var(--color-heading);
  }

  /* Pestañas */
  &__filters {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.6rem;
    margin-top: -1.25rem;
  }

  &__filter {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    min-height: 44px;
    padding: 0 1.4rem;
    font: inherit;
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--color-text);
    background: transparent;
    border: 1px solid var(--color-border);
    border-radius: 999px;
    cursor: pointer;
    transition: background 0.2s, color 0.2s, border-color 0.2s;

    &:hover { border-color: var(--color-accent); }

    &--active {
      color: var(--color-bg);
      background: var(--color-accent);
      border-color: var(--color-accent);
    }
  }

  &__count {
    font-size: 0.8rem;
    font-weight: 700;
    opacity: 0.75;
  }

  /* Bloques: empresas y personales */
  &__group {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  &__group-header {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    padding-left: 1rem;
    border-left: 3px solid var(--color-accent);
  }

  &__group-title {
    margin: 0;
    font-family: var(--font-heading);
    font-size: 1.5rem;
    color: var(--color-heading);
  }

  &__group-hint {
    margin: 0;
    font-size: 0.95rem;
    color: var(--color-muted);
  }

  /* Grilla */
  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  /* Tarjeta que se voltea */
  &__card {
    position: relative;
    height: 320px;
    perspective: 1100px;

    &:focus-within .portfolio__flip,
    &--flipped .portfolio__flip {
      transform: rotateY(180deg);
    }

    @media (hover: hover) {
      &:hover .portfolio__flip { transform: rotateY(180deg); }
    }
  }

  &__flip {
    position: absolute;
    inset: 0;
    transform-style: preserve-3d;
    transition: transform 0.6s;
  }

  &__face {
    position: absolute;
    inset: 0;
    box-sizing: border-box;
    overflow: hidden;
    border-radius: 20px;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;

    &--front {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
    }

    &--back {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
      gap: 0.75rem;
      padding: 1.75rem;
      background: var(--color-surface);
      border: 1px solid var(--color-accent);
      transform: rotateY(180deg);
    }
  }

  &__image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__badge {
    position: absolute;
    top: 14px;
    left: 14px;
    padding: 0.3rem 0.75rem;
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--color-accent);
    background: rgba(10, 10, 16, 0.9);
    border-radius: 999px;
  }

  &__overlay-title {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    padding: 0.9rem 1.25rem;
    font-family: var(--font-heading);
    font-size: 1.05rem;
    font-weight: 600;
    background: rgba(10, 10, 16, 0.92);
  }

  &__kind {
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--color-accent);
  }

  &__project-title {
    margin: 0;
    font-family: var(--font-heading);
    font-size: 1.4rem;
    color: var(--color-heading);
  }

  &__description {
    margin: 0;
    font-size: 0.95rem;
    line-height: 1.55;
    color: var(--color-muted);
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  /* Botones */
  &__button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 44px;
    padding: 0 1.2rem;
    font: inherit;
    font-size: 0.9rem;
    font-weight: 700;
    text-decoration: none;
    border: 1px solid transparent;
    border-radius: 12px;
    cursor: pointer;
    transition: transform 0.2s, border-color 0.2s;

    &:hover { transform: translateY(-2px); }

    &--primary {
      color: var(--color-bg);
      background: var(--color-accent);
    }

    &--ghost {
      color: var(--color-text);
      background: transparent;
      border-color: var(--color-violet);

      &:hover { border-color: var(--color-accent); }
    }

    &--inline { align-self: flex-start; }
  }

  &__icon {
    width: 20px;
    height: 20px;
    fill: currentColor;
  }

  /* Ventana de vista previa */
  &__dialog {
    width: min(1000px, 94vw);
    max-height: 92vh;
    padding: 0;
    overflow-y: auto;
    color: var(--color-text);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 24px;

    &::backdrop { background: rgba(5, 5, 10, 0.86); }
  }

  &__viewer {
    display: flex;
    flex-wrap: wrap;
    gap: 1.75rem;
    padding: 1.75rem;
  }

  &__carousel {
    position: relative;
    flex: 1 1 520px;
    min-width: 0;
    align-self: flex-start;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background: var(--color-surface-2);
    border-radius: 16px;
  }

  &__slide {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__nav {
    position: absolute;
    top: 50%;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    margin-top: -22px;
    color: var(--color-text);
    background: rgba(10, 10, 16, 0.85);
    border: 1px solid var(--color-border);
    border-radius: 50%;
    cursor: pointer;

    &:hover { border-color: var(--color-accent); }

    &--prev { left: 12px; }
    &--next { right: 12px; }
  }

  &__dots {
    position: absolute;
    right: 0;
    bottom: 8px;
    left: 0;
    display: flex;
    justify-content: center;
    gap: 2px;
  }

  &__dot {
    display: grid;
    place-items: center;
    width: 44px;
    height: 24px;
    padding: 0;
    background: transparent;
    border: 0;
    cursor: pointer;
  }

  &__dot-mark {
    display: block;
    width: 8px;
    height: 8px;
    background: rgba(255, 255, 255, 0.55);
    border-radius: 999px;
    transition: width 0.2s, background 0.2s;

    &--active {
      width: 28px;
      background: var(--color-accent);
    }
  }

  &__info {
    display: flex;
    flex: 1 1 300px;
    flex-direction: column;
    gap: 0.6rem;
    min-width: 0;
  }

  &__info-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  &__close {
    min-height: 44px;
    padding: 0 1rem;
    font: inherit;
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--color-text);
    background: transparent;
    border: 1px solid var(--color-border);
    border-radius: 10px;
    cursor: pointer;

    &:hover { border-color: var(--color-accent); }
  }

  &__info-title {
    margin: 0;
    font-family: var(--font-heading);
    font-size: 1.6rem;
    color: var(--color-heading);
  }

  &__info-text {
    margin: 0 0 0.4rem;
    line-height: 1.6;
    color: var(--color-muted);
  }

  &__subtitle {
    margin: 0.6rem 0 0;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--color-violet);
  }

  &__detail {
    margin: 0;
    font-size: 0.95rem;
    line-height: 1.65;
  }

  &__modules {
    margin: 0;
    padding-left: 1.25rem;
    font-size: 0.95rem;
    line-height: 1.7;
  }

  &__tech {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin: 0.6rem 0 0;
    padding: 0;
    list-style: none;
  }

  &__chip {
    padding: 0.4rem 0.9rem;
    font-size: 0.875rem;
    color: #d9cfff;
    background: rgba(139, 108, 255, 0.18);
    border-radius: 999px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .portfolio__flip,
  .portfolio__button,
  .portfolio__dot-mark { transition: none; }
}
</style>