<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import profilePhoto from '@/assets/images/foto.jpg'
import { aboutTabs } from '../../data/about.ts'

/* ---------- Estado: Sobre mí ---------- */
const activeTabId = ref(aboutTabs[0].id)
const activeTab = computed(
    () => aboutTabs.find((tab) => tab.id === activeTabId.value) ?? aboutTabs[0],
)

</script>

<template>
    <!-- ============ SOBRE MÍ ============ -->
    <section id="resumen" class="about">
        <div class="about__container">
            <div class="about__info">
                <span class="about__eyebrow">Sobre mí</span>
                <h2 class="about__title">Oscar Añamaco Ruiz</h2>
                <p class="about__subtitle">Ingeniero de Sistemas · Desarrollo de aplicaciones web</p>

                <div class="about__card">
                    <div class="about__tabs" role="tablist" aria-label="Información sobre mí">
                        <button v-for="tab in aboutTabs" :id="`tab-${tab.id}`" :key="tab.id" class="about__tab"
                            :class="{ 'about__tab--active': tab.id === activeTabId }" role="tab" type="button"
                            :aria-selected="tab.id === activeTabId" :aria-controls="`panel-${tab.id}`"
                            @click="activeTabId = tab.id">
                            {{ tab.label }}
                        </button>
                    </div>

                    <p :id="`panel-${activeTab.id}`" class="about__text" role="tabpanel"
                        :aria-labelledby="`tab-${activeTab.id}`">
                        {{ activeTab.text }}
                    </p>
                </div>

                <div class="about__actions">
                    <a class="about__button about__button--primary" href="/cv/Oscar-Anamaco-CV.pdf" download>
                        Descargar CV
                        <Icon icon="mdi:download" width="18" height="18" aria-hidden="true" />
                    </a>
                    <a class="about__button about__button--ghost" href="#portafolio">Ver portafolio</a>
                </div>
            </div>

            <div class="about__photo-wrap">
                <img class="about__photo" :src="profilePhoto" alt="Foto de Oscar Añamaco" width="340" height="340" />
            </div>
        </div>
    </section>

</template>

<style scoped lang="scss">
/* ---------- Sobre mí ---------- */
.about {
    padding: clamp(3rem, 8vw, 6rem) clamp(1rem, 4vw, 1.5rem);
    background: var(--color-bg);
    color: var(--color-text);

    &__container {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: clamp(2rem, 4vw, 3rem);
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
        font-size: clamp(1rem, 2.5vw, 1.25rem);
        color: var(--color-muted);
    }

    &__card {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        padding: clamp(1rem, 3vw, 1.5rem);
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

        &:hover {
            border-color: var(--color-accent);
        }

        &--active {
            color: var(--color-bg);
            background: var(--color-accent);
            border-color: var(--color-accent);
        }
    }

    &__text {
        margin: 0;
        min-height: 7rem;
        font-size: clamp(0.95rem, 2vw, 1.05rem);
        line-height: 1.65;
        white-space: pre-line;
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

        &:hover {
            transform: translateY(-2px);
        }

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

/* ---------- Tablet: foto arriba, texto abajo ---------- */
@media (max-width: 983px) {
    .about {
        &__container {
            flex-direction: column-reverse;
            flex-wrap: nowrap;
        }

        &__info {
            flex: none;
            width: 100%;
            max-width: 640px;
            text-align: center;
        }

        &__text {
            text-align: left;
        }

        &__tabs,
        &__actions {
            justify-content: center;
        }

        &__photo {
            width: clamp(200px, 40vw, 300px);
        }
    }
}

/* ---------- Celular ---------- */
@media (max-width: 576px) {
    .about {
        &__tab {
            flex: 1;
            padding: 0 0.5rem;
            font-size: 0.875rem;
        }

        &__text {
            min-height: 0;
        }

        &__actions {
            flex-direction: column;
        }

        &__button {
            justify-content: center;
        }

        &__photo-wrap {
            padding: 0.5rem;
            box-shadow: 0 0 0 6px rgba(139, 108, 255, 0.12);
        }

        &__info {
            flex: 1 1 520px;
            max-width: 620px; // deja más espacio entre el texto y la foto
            min-width: 0;
            display: flex;
            flex-direction: column;
            gap: 1.25rem;
        }

        &__photo {
            display: block;
            width: min(340px, 70vw);
            height: auto; // evita que se vea ovalada
            aspect-ratio: 1 / 1;
            object-fit: cover;
            border-radius: 50%;
        }
        }
}
</style>