
<script setup lang="ts">
import { computed, ref } from 'vue'
import {
    mdiChevronLeft,
    mdiChevronRight,
    mdiClose,
    mdiEye,
    mdiGithub,
} from '@mdi/js'

import { projects } from '../../data/projects'
import type {
    Project,
    ProjectTabs,
    ProjectKind,
    ProjectFilter,
} from '../../types'

const activeTab = ref<ProjectFilter>('Todos')

const countOf = (kind: ProjectKind) =>
    projects.filter((p) => p.kind === kind).length

const tabs: ProjectTabs[] = [
    { id: 'Todos', label: 'Todos', count: projects.length },
    { id: 'Empresa', label: 'En empresas', count: countOf('Empresa') },
    { id: 'Personal', label: 'Personales', count: countOf('Personal') },
]

const allBlocks = [
    {
        kind: 'Empresa' as const,
        title: 'Proyectos en empresas',
        hint: 'Módulos y sistemas en los que trabajé dentro de cada empresa.',
        items: projects.filter((p) => p.kind === 'Empresa'),
    },
    {
        kind: 'Personal' as const,
        title: 'Proyectos personales',
        hint: 'Proyectos propios, con el código disponible en GitHub.',
        items: projects.filter((p) => p.kind === 'Personal'),
    },
]

const blocks = computed(() =>
    allBlocks.filter(
        (block) =>
            activeTab.value === 'Todos' ||
            block.kind === activeTab.value,
    ),
)

/* ---------- Tarjetas ---------- */

const flippedId = ref<string | null>(null)

const selectTab = (id: ProjectFilter) => {
    activeTab.value = id
    flippedId.value = null
}

const onCardClick = (project: Project, event: MouseEvent) => {
    if (!window.matchMedia('(hover: none)').matches) return

    if ((event.target as HTMLElement).closest('a, button')) return

    flippedId.value =
        flippedId.value === project.id ? null : project.id
}

/* ---------- Modal del proyecto ---------- */

const dialogRef = ref<HTMLDialogElement | null>(null)
const current = ref<Project | null>(null)
const slide = ref(0)

const openPreview = (project: Project) => {
    current.value = project
    slide.value = 0
    dialogRef.value?.showModal()
}

const closePreview = () => {
    closeImageViewer()
    dialogRef.value?.close()
}

const next = () => {
    if (!current.value || !current.value.images.length) return

    slide.value = (slide.value + 1) % current.value.images.length
}

const prev = () => {
    if (!current.value || !current.value.images.length) return

    const total = current.value.images.length
    slide.value = (slide.value - 1 + total) % total
}

const onDialogClick = (event: MouseEvent) => {
    if (event.target === dialogRef.value) closePreview()
}

/* ---------- Visor de imagen ampliada ---------- */

const imageDialogRef = ref<HTMLDialogElement | null>(null)

const activeImage = computed(() => {
    return current.value?.images?.[slide.value] ?? current.value?.cover
})

const openImageViewer = () => {
    if (!activeImage.value) return

    imageDialogRef.value?.showModal()
}

const closeImageViewer = () => {
    if (imageDialogRef.value?.open) {
        imageDialogRef.value.close()
    }
}

const onImageDialogClick = (event: MouseEvent) => {
    if (event.target === imageDialogRef.value) {
        closeImageViewer()
    }
}
</script>

<template>
    <section id="portafolio" class="portfolio">
        <div class="portfolio__container">

            <header class="portfolio__header">
                <span class="portfolio__eyebrow">Portafolio</span>
                <h2 class="portfolio__title">Proyectos</h2>
            </header>

            <!-- Filtros -->
            <div class="portfolio__filters" role="group" aria-label="Tipo de proyecto">
                <button
                    v-for="tab in tabs"
                    :key="tab.id"
                    class="portfolio__filter"
                    :class="{ 'portfolio__filter--active': tab.id === activeTab }"
                    type="button"
                    :aria-pressed="tab.id === activeTab"
                    @click="selectTab(tab.id)"
                >
                    {{ tab.label }}
                    <span class="portfolio__count">{{ tab.count }}</span>
                </button>
            </div>

            <Transition name="portfolio-fade" mode="out-in">
                <div :key="activeTab" class="portfolio__blocks">

                    <section
                        v-for="block in blocks"
                        :key="block.kind"
                        class="portfolio__group"
                        :aria-labelledby="`group-${block.kind}`"
                    >
                        <header class="portfolio__group-header">
                            <h3
                                :id="`group-${block.kind}`"
                                class="portfolio__group-title"
                            >
                                {{ block.title }}
                            </h3>

                            <p class="portfolio__group-hint">
                                {{ block.hint }}
                            </p>
                        </header>

                        <!-- Tarjetas -->
                        <ul class="portfolio__grid">
                            <li
                                v-for="(project, index) in block.items"
                                :key="project.id"
                                class="portfolio__card"
                                :class="{
                                    'portfolio__card--flipped':
                                        flippedId === project.id
                                }"
                                :style="{
                                    '--delay': `${Math.min(index, 8) * 70}ms`
                                }"
                                @click="onCardClick(project, $event)"
                            >
                                <div class="portfolio__flip">

                                    <!-- Frente -->
                                    <div class="portfolio__face portfolio__face--front">
                                        <img
                                            class="portfolio__image"
                                            :src="project.cover"
                                            :alt="`Imagen de ${project.title}`"
                                        />

                                        <span class="portfolio__badge">
                                            {{ project.company ?? 'Personal' }}
                                        </span>

                                        <div class="portfolio__overlay-title">
                                            {{ project.title }}
                                        </div>
                                    </div>

                                    <!-- Reverso -->
                                    <div class="portfolio__face portfolio__face--back">
                                        <span class="portfolio__kind">
                                            {{
                                                project.kind === 'Empresa'
                                                    ? project.company
                                                    : 'Proyecto personal'
                                            }}
                                        </span>

                                        <h4 class="portfolio__project-title">
                                            {{ project.title }}
                                        </h4>

                                        <p class="portfolio__description">
                                            {{ project.shortSummary ?? project.summary }}
                                        </p>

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
            </Transition>
        </div>

        <!-- =================================
             MODAL DE DETALLE DEL PROYECTO
        ================================== -->

        <dialog
            ref="dialogRef"
            class="portfolio__dialog"
            aria-label="Vista previa del proyecto"
            @click="onDialogClick"
            @keydown.left="prev"
            @keydown.right="next"
        >
            <button
                class="portfolio__close"
                type="button"
                aria-label="Cerrar"
                @click="closePreview"
            >
                <svg class="portfolio__icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path :d="mdiClose" />
                </svg>
            </button>

            <div v-if="current" class="portfolio__viewer">

                <!-- Imagen y tecnologías -->
                <div class="portfolio__media">

                    <div class="portfolio__carousel">

                        <img
                            class="portfolio__slide"
                            :src="current.images[slide]"
                            :alt="`${current.title}: imagen ${slide + 1} de ${current.images.length}`"
                        />

                        <!-- Botón ampliar -->
                        <button
                            class="portfolio__expand"
                            type="button"
                            aria-label="Ampliar imagen"
                            title="Ampliar imagen"
                            @click="openImageViewer"
                        >
                            <span aria-hidden="true">⛶</span>
                        </button>

                        <!-- Navegación -->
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
                                    <span
                                        class="portfolio__dot-mark"
                                        :class="{
                                            'portfolio__dot-mark--active': index === slide
                                        }"
                                    />
                                </button>
                            </div>

                        </template>
                    </div>

                    <h4 class="portfolio__subtitle">
                        Tecnologías utilizadas
                    </h4>

                    <ul class="portfolio__tech" aria-label="Tecnologías aplicadas">
                        <li
                            v-for="(tech, index) in current.tech"
                            :key="index"
                            class="portfolio__chip"
                        >
                            {{ tech }}
                        </li>
                    </ul>
                </div>

                <!-- Información del proyecto -->
                <div class="portfolio__info">

                    <div class="portfolio__info-top">
                        <span class="portfolio__kind">
                            {{
                                current.kind === 'Empresa'
                                    ? current.company
                                    : 'Proyecto personal'
                            }}
                        </span>
                    </div>

                    <h3 class="portfolio__info-title">
                        {{ current.title }}
                    </h3>

                    <span v-if="current.scope" class="portfolio__scope">
                        {{ current.scope }}
                    </span>

                    <p class="portfolio__info-text">
                        {{ current.summary }}
                    </p>

                    <h4 class="portfolio__subtitle">
                        {{ current.kind === 'Empresa' ? 'Lo que desarrollé' : 'Funcionalidades' }}
                    </h4>

                    <ul class="portfolio__modules">
                        <li
                            v-for="module in current.modules"
                            :key="module"
                        >
                            {{ module }}
                        </li>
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

        <!-- =================================
             VISOR DE IMAGEN AMPLIADA
        ================================== -->

        <Teleport to="body">
            <dialog
                ref="imageDialogRef"
                class="portfolio__lightbox"
                aria-label="Imagen ampliada del proyecto"
                @click="onImageDialogClick"
                @keydown.left="prev"
                @keydown.right="next"
            >
                <div class="portfolio__lightbox-content">

                    <!-- Barra superior -->
                    <div class="portfolio__lightbox-toolbar">

                        <span class="portfolio__lightbox-counter">
                            {{ slide + 1 }} / {{ current?.images.length ?? 0 }}
                        </span>

                        <button
                            class="portfolio__lightbox-close"
                            type="button"
                            aria-label="Cerrar imagen ampliada"
                            @click="closeImageViewer"
                        >
                            <svg class="portfolio__icon" viewBox="0 0 24 24" aria-hidden="true">
                                <path :d="mdiClose" />
                            </svg>
                        </button>
                    </div>

                    <!-- Imagen original -->
                    <div class="portfolio__lightbox-stage">

                        <button
                            v-if="current && current.images.length > 1"
                            class="portfolio__lightbox-nav portfolio__lightbox-nav--prev"
                            type="button"
                            aria-label="Imagen anterior"
                            @click="prev"
                        >
                            <svg class="portfolio__icon" viewBox="0 0 24 24" aria-hidden="true">
                                <path :d="mdiChevronLeft" />
                            </svg>
                        </button>

                        <img
                            v-if="activeImage"
                            class="portfolio__lightbox-image"
                            :src="activeImage"
                            :alt="`${current?.title} - imagen ampliada`"
                        />

                        <button
                            v-if="current && current.images.length > 1"
                            class="portfolio__lightbox-nav portfolio__lightbox-nav--next"
                            type="button"
                            aria-label="Imagen siguiente"
                            @click="next"
                        >
                            <svg class="portfolio__icon" viewBox="0 0 24 24" aria-hidden="true">
                                <path :d="mdiChevronRight" />
                            </svg>
                        </button>

                    </div>

                    <p class="portfolio__lightbox-title">
                        {{ current?.title }}
                    </p>

                </div>
            </dialog>
        </Teleport>

    </section>
</template>

<style scoped lang="scss">
.portfolio {
    padding: clamp(3rem, 8vw, 6rem) clamp(1rem, 4vw, 1.5rem);
    scroll-margin-top: 4rem;
    background: var(--color-bg);
    color: var(--color-text);

    &__container,
    &__blocks {
        display: flex;
        flex-direction: column;
        gap: clamp(2rem, 6vw, 3.5rem);
    }

    &__container {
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

    /* Filtros */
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

        &:hover {
            border-color: var(--color-accent);
        }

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

    /* Bloques */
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
        font-size: clamp(1.25rem, 4vw, 1.5rem);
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
        grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
        gap: 1.5rem;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    /* Tarjetas */
    &__card {
        position: relative;
        height: 320px;
        perspective: 1100px;
        animation: portfolio-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) var(--delay, 0ms) backwards;

        &:focus-within .portfolio__flip,
        &--flipped .portfolio__flip {
            transform: rotateY(180deg);
        }

        @media (hover: hover) {
            &:hover .portfolio__flip {
                transform: rotateY(180deg);
            }
        }
    }

    &__flip {
        position: absolute;
        inset: 0;
        transform-style: preserve-3d;
        transition: transform 1s cubic-bezier(0.45, 0.05, 0.25, 1);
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
            gap: 0.6rem;
            padding: 1.5rem;
            background: var(--color-surface);
            border: 1px solid var(--color-accent);
            transform: rotateY(180deg);

            .portfolio__kind {
                letter-spacing: 0.06em;
            }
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

    &__project-title,
    &__description {
        display: -webkit-box;
        flex-shrink: 0;
        margin: 0;
        overflow: hidden;
        -webkit-box-orient: vertical;
    }

    &__project-title {
        font-family: var(--font-heading);
        font-size: 1.25rem;
        color: var(--color-heading);
        -webkit-line-clamp: 2;
        line-clamp: 2;
    }

    &__description {
        font-size: 0.95rem;
        line-height: 1.55;
        color: var(--color-muted);
        -webkit-line-clamp: 3;
        line-clamp: 3;
    }

    &__actions {
        display: flex;
        flex-shrink: 0;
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

        &:hover {
            transform: translateY(-2px);
        }

        &--primary {
            color: var(--color-bg);
            background: var(--color-accent);
        }

        &--ghost {
            color: var(--color-text);
            background: transparent;
            border-color: var(--color-violet);

            &:hover {
                border-color: var(--color-accent);
            }
        }

        &--inline {
            align-self: flex-start;
        }
    }

    &__icon {
        width: 20px;
        height: 20px;
        fill: currentColor;
        flex-shrink: 0;
    }

    /* Modal del proyecto */
    &__dialog {
        width: min(1000px, 94vw);
        max-height: 92vh;
        max-height: 92dvh;
        padding: 0;
        overflow-y: auto;
        color: var(--color-text);
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: 24px;

        &::backdrop {
            background: rgba(5, 5, 10, 0.86);
        }
    }

    &__viewer {
        display: flex;
        flex-wrap: wrap;
        gap: 1.75rem;
        padding: 1.75rem;
    }

    &__media {
        display: flex;
        flex: 1 1 520px;
        flex-direction: column;
        align-self: flex-start;
        gap: 0.75rem;
        min-width: 0;
    }

    &__carousel {
        position: relative;
        width: 100%;
        aspect-ratio: 16 / 10;
        overflow: hidden;
        background: var(--color-surface-2);
        border-radius: 16px;
    }

    &__slide {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: contain;
        background: var(--color-surface-2);
    }

    /* Botón ampliar */
    &__expand {
        position: absolute;
        top: 12px;
        right: 12px;
        z-index: 2;
        display: grid;
        place-items: center;
        width: 42px;
        height: 42px;
        color: white;
        font-size: 1.6rem;
        background: rgba(10, 10, 16, 0.85);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 10px;
        cursor: pointer;
        transition: background 0.2s, transform 0.2s;

        &:hover {
            background: var(--color-accent);
            transform: scale(1.08);
        }
    }

    /* Flechas del carrusel */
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

        &:hover {
            border-color: var(--color-accent);
        }

        &--prev {
            left: 12px;
        }

        &--next {
            right: 12px;
        }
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

    /* Información */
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
        min-height: 44px;
        padding-right: 3rem;
    }

    &__close {
        position: sticky;
        top: 0.75rem;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        margin: 0.75rem 0.75rem -3.5rem auto;
        padding: 0;
        color: var(--color-text);
        background: rgba(10, 10, 16, 0.9);
        border: 1px solid var(--color-border);
        border-radius: 50%;
        cursor: pointer;

        &:hover {
            border-color: var(--color-accent);
        }
    }

    &__info-title {
        margin: 0;
        font-family: var(--font-heading);
        font-size: clamp(1.3rem, 4vw, 1.6rem);
        color: var(--color-heading);
    }

    &__scope {
        align-self: flex-start;
        padding: 0.3rem 0.8rem;
        font-size: 0.8rem;
        font-weight: 700;
        color: var(--color-bg);
        background: var(--color-accent);
        border-radius: 999px;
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
        margin: 0;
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

    /* =================================
       VISOR DE IMAGEN AMPLIADA
    ================================= */

    &__lightbox {
        position: fixed;
        inset: 0;
        width: 100vw;
        height: 100vh;
        height: 100dvh;
        max-width: none;
        max-height: none;
        margin: 0;
        padding: 0;
        overflow: hidden;
        color: white;
        background: rgba(5, 4, 14, 0.97);
        border: 0;

        &::backdrop {
            background: rgba(5, 4, 14, 0.97);
        }
    }

    &__lightbox-content {
        display: flex;
        flex-direction: column;
        width: 100%;
        height: 100%;
        padding: 1rem 1.5rem;
        box-sizing: border-box;
    }

    &__lightbox-toolbar {
        display: flex;
        flex: 0 0 auto;
        align-items: center;
        justify-content: space-between;
        min-height: 48px;
    }

    &__lightbox-counter {
        font-size: 0.9rem;
        font-weight: 600;
        color: rgba(255, 255, 255, 0.75);
    }

    &__lightbox-close {
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        color: white;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 50%;
        cursor: pointer;
        transition: background 0.2s;

        &:hover {
            background: var(--color-accent);
        }
    }

    &__lightbox-stage {
        position: relative;
        display: flex;
        flex: 1 1 auto;
        align-items: center;
        justify-content: center;
        min-height: 0;
        padding: 0.75rem 4rem;
    }

    &__lightbox-image {
        display: block;
        max-width: 100%;
        max-height: 100%;
        width: auto;
        height: auto;
        object-fit: contain;
        border-radius: 6px;
        box-shadow: 0 15px 60px rgba(0, 0, 0, 0.4);
    }

    &__lightbox-nav {
        position: absolute;
        top: 50%;
        z-index: 2;
        display: grid;
        place-items: center;
        width: 48px;
        height: 48px;
        margin-top: -24px;
        color: white;
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 50%;
        cursor: pointer;
        transition: background 0.2s;

        &:hover {
            background: var(--color-accent);
        }

        &--prev {
            left: 0;
        }

        &--next {
            right: 0;
        }
    }

    &__lightbox-title {
        flex: 0 0 auto;
        margin: 0;
        padding: 0.75rem 0;
        font-family: var(--font-heading);
        font-size: 0.95rem;
        text-align: center;
        color: rgba(255, 255, 255, 0.7);
    }
}

/* Animaciones */
.portfolio-fade-leave-active {
    transition: opacity 0.2s ease, transform 0.2s ease;
}

.portfolio-fade-leave-to {
    opacity: 0;
    transform: translateY(-10px);
}

@keyframes portfolio-in {
    from {
        opacity: 0;
        transform: translateY(24px) scale(0.96);
    }
}

/* Celular */
@media (max-width: 576px) {
    .portfolio {
        &__filter {
            padding: 0 1rem;
            font-size: 0.875rem;
        }

        &__card {
            height: 340px;
        }

        &__face--back {
            padding: 1.25rem;
        }

        &__project-title {
            font-size: 1.2rem;
        }

        &__description {
            font-size: 0.875rem;
        }

        &__dialog {
            border-radius: 16px;
        }

        &__viewer {
            gap: 1rem;
            padding: 0.75rem;
        }

        &__media {
            flex-basis: 100%;
        }

        &__carousel {
            border-radius: 12px;
        }

        &__info {
            flex-basis: 100%;
        }

        &__info-top {
            min-height: 0;
            padding-right: 0;
        }

        &__nav {
            width: 36px;
            height: 36px;
            margin-top: -18px;

            &--prev {
                left: 6px;
            }

            &--next {
                right: 6px;
            }
        }

        &__dot {
            width: 32px;
        }

        /* Visor en celular */
        &__lightbox-content {
            padding: 0.5rem;
        }

        &__lightbox-stage {
            padding: 0.5rem 2.5rem;
        }

        &__lightbox-nav {
            width: 36px;
            height: 36px;
            margin-top: -18px;
        }

        &__lightbox-image {
            max-width: 100%;
            max-height: 100%;
        }
    }
}

@media (prefers-reduced-motion: reduce) {
    .portfolio__flip,
    .portfolio__card,
    .portfolio__button,
    .portfolio__dot-mark,
    .portfolio__expand,
    .portfolio__lightbox-close,
    .portfolio-fade-leave-active {
        transition: none;
        animation: none;
    }
}
</style>
