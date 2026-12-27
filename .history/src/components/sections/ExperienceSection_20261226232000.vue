<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'

/* ---------- Tipos ---------- */
interface Job {
  id: string
  company: string
  period: string
  role: string
  /** Funciones que realicé: una por línea, empezando con un verbo */
  duties: string[]
  /** Tecnologías que apliqué */
  tech: string[]
  /** Ruta al certificado de trabajo (PDF o imagen). Opcional */
  certificate?: string
}

/* ---------- Datos (de la más reciente a la más antigua) ---------- */
const jobs: Job[] = [
  {
    id: 'udep',
    company: 'Universidad de Piura (UDEP)',
    period: '[AÑO] — Actualidad',
    role: 'Desarrollador · Módulo de Postulantes',
    duties: [
      'Desarrollo de herramientas para el flujo de admisión de postulantes.',
      'Integración del sistema con Salesforce.',
      '[Agrega otra función o un resultado medible]',
    ],
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
    certificate: '/certificados/udep.pdf',
  },
  {
    id: 'empresa-3',
    company: '[Empresa 3]',
    period: '[AÑO] — [AÑO]',
    role: '[Cargo]',
    duties: ['[Función 1]', '[Función 2]', '[Función 3]'],
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
    // certificate: '/certificados/empresa-3.pdf',
  },
  {
    id: 'empresa-2',
    company: '[Empresa 2]',
    period: '[AÑO] — [AÑO]',
    role: '[Cargo]',
    duties: ['[Función 1]', '[Función 2]', '[Función 3]'],
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
  },
  {
    id: 'empresa-1',
    company: '[Empresa 1]',
    period: '[AÑO] — [AÑO]',
    role: '[Cargo]',
    duties: ['[Función 1]', '[Función 2]', '[Función 3]'],
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
  },
]

/* ---------- Estado: un solo trabajo abierto a la vez ---------- */
const openId = ref<string | null>(jobs[0].id)

const toggle = (id: string) => {
  openId.value = openId.value === id ? null : id
}

/* ---------- Vista previa del certificado ---------- */
const dialogRef = ref<HTMLDialogElement | null>(null)
const current = ref<Job | null>(null)

const isPdf = computed(() => current.value?.certificate?.toLowerCase().endsWith('.pdf') ?? false)

const openCertificate = (job: Job) => {
  current.value = job
  dialogRef.value?.showModal()
}

const closeCertificate = () => dialogRef.value?.close()

// Un clic en el fondo oscuro (el propio <dialog>) lo cierra
const onDialogClick = (event: MouseEvent) => {
  if (event.target === dialogRef.value) closeCertificate()
}
</script>

<template>
  <section id="experiencia" class="experience">
    <div class="experience__container">
      <header class="experience__header">
        <span class="experience__eyebrow">Experiencia</span>
        <h2 class="experience__title">Trayectoria profesional</h2>
        <p class="experience__hint">Haz clic en una empresa para ver mis funciones.</p>
      </header>

      <ol class="experience__list">
        <li
          v-for="job in jobs"
          :key="job.id"
          class="experience__item"
          :class="{ 'experience__item--open': openId === job.id }"
        >
          <span class="experience__dot" aria-hidden="true" />

          <div class="experience__card">
            <button
              :id="`job-${job.id}`"
              class="experience__toggle"
              type="button"
              :aria-expanded="openId === job.id"
              :aria-controls="`job-panel-${job.id}`"
              @click="toggle(job.id)"
            >
              <span class="experience__top">
                <span class="experience__company">{{ job.company }}</span>
                <span class="experience__period">{{ job.period }}</span>
              </span>
              <span class="experience__role">{{ job.role }}</span>
            </button>

            <div
              v-if="openId === job.id"
              :id="`job-panel-${job.id}`"
              class="experience__body"
              role="region"
              :aria-labelledby="`job-${job.id}`"
            >
              <ul class="experience__duties">
                <li v-for="duty in job.duties" :key="duty">{{ duty }}</li>
              </ul>

              <div class="experience__footer">
                <ul class="experience__tech" aria-label="Tecnologías aplicadas">
                  <li v-for="(tech, index) in job.tech" :key="index" class="experience__chip">
                    {{ tech }}
                  </li>
                </ul>

                <button
                  v-if="job.certificate"
                  class="experience__cert"
                  type="button"
                  @click="openCertificate(job)"
                >
                  <Icon icon="mdi:eye-outline" width="20" height="20" aria-hidden="true" />
                  Ver certificado
                </button>
              </div>
            </div>
          </div>
        </li>
      </ol>
    </div>

    <!-- Vista previa del certificado de trabajo -->
    <dialog
      ref="dialogRef"
      class="experience__dialog"
      aria-label="Vista previa del certificado de trabajo"
      @click="onDialogClick"
    >
      <div v-if="current && current.certificate" class="experience__viewer">
        <div class="experience__viewer-bar">
          <span class="experience__viewer-title">Certificado · {{ current.company }}</span>
          <div class="experience__viewer-actions">
            <a class="experience__viewer-link" :href="current.certificate" download>Descargar</a>
            <button class="experience__viewer-close" type="button" @click="closeCertificate">
              Cerrar
            </button>
          </div>
        </div>

        <iframe
          v-if="isPdf"
          class="experience__viewer-frame"
          :src="current.certificate"
          :title="`Certificado de trabajo de ${current.company}`"
        />
        <img
          v-else
          class="experience__viewer-image"
          :src="current.certificate"
          :alt="`Certificado de trabajo de ${current.company}`"
        />
      </div>
    </dialog>
  </section>
</template>

<style scoped lang="scss">
.experience {
  padding: 6rem 1.5rem;
  background: var(--color-bg);
  color: var(--color-text);

  &__container {
    display: flex;
    flex-direction: column;
    gap: 2.5rem;
    max-width: 900px;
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

  &__hint {
    margin: 0;
    color: var(--color-muted);
  }

  /* Línea de tiempo */
  &__list {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin: 0;
    padding: 0;
    list-style: none;

    &::before {
      content: '';
      position: absolute;
      top: 1.75rem;
      bottom: 1.75rem;
      left: 7px;
      width: 2px;
      background: rgba(124, 92, 255, 0.35);
    }
  }

  &__item {
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: 1.5rem;
  }

  &__dot {
    flex: 0 0 16px;
    width: 16px;
    height: 16px;
    margin-top: 1.65rem;
    box-sizing: border-box;
    background: var(--color-bg);
    border: 3px solid var(--color-violet);
    border-radius: 50%;
    z-index: 1;
    transition: background 0.2s, border-color 0.2s;

    .experience__item--open & {
      background: var(--color-accent);
      border-color: var(--color-accent);
    }
  }

  /* Tarjeta */
  &__card {
    flex: 1 1 auto;
    min-width: 0;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 16px;
    transition: background 0.2s, border-color 0.2s;

    &:hover { background: var(--color-surface-2); }

    .experience__item--open & {
      background: var(--color-surface-2);
      border-color: var(--color-accent);
    }
  }

  &__toggle {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    width: 100%;
    min-height: 44px;
    padding: 1.4rem 1.75rem;
    font: inherit;
    color: inherit;
    text-align: left;
    background: transparent;
    border: 0;
    border-radius: 16px;
    cursor: pointer;
  }

  &__top {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.5rem;
  }

  &__company {
    font-family: var(--font-heading);
    font-size: 1.4rem;
    font-weight: 700;
  }

  &__period {
    font-size: 0.875rem;
    color: var(--color-muted);
  }

  &__role {
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--color-accent);
  }

  /* Contenido desplegado */
  &__body {
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
    padding: 0 1.75rem 1.5rem;
  }

  &__duties {
    margin: 0;
    padding-left: 1.25rem;
    font-size: 0.95rem;
    line-height: 1.7;
  }

  &__footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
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

  &__cert {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 44px;
    padding: 0 1.1rem;
    font: inherit;
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--color-text);
    background: transparent;
    border: 1px solid var(--color-violet);
    border-radius: 10px;
    cursor: pointer;
    transition: border-color 0.2s, color 0.2s;

    &:hover {
      color: var(--color-accent);
      border-color: var(--color-accent);
    }
  }

  /* Vista previa del certificado */
  &__dialog {
    width: min(960px, 92vw);
    height: min(88vh, 900px);
    padding: 0;
    color: var(--color-text);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 20px;
    overflow: hidden;

    &::backdrop { background: rgba(5, 5, 10, 0.86); }
  }

  &__viewer {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  &__viewer-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.75rem 1.25rem;
    border-bottom: 1px solid var(--color-border);
  }

  &__viewer-title {
    font-family: var(--font-heading);
    font-weight: 600;
  }

  &__viewer-actions {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  &__viewer-link,
  &__viewer-close {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 1rem;
    font: inherit;
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--color-text);
    text-decoration: none;
    background: transparent;
    border: 1px solid var(--color-border);
    border-radius: 10px;
    cursor: pointer;

    &:hover { border-color: var(--color-accent); }
  }

  &__viewer-frame {
    flex: 1 1 auto;
    width: 100%;
    border: 0;
    background: #fff;
  }

  &__viewer-image {
    flex: 1 1 auto;
    min-height: 0;
    width: 100%;
    object-fit: contain;
    background: #fff;
  }
}

@media (prefers-reduced-motion: reduce) {
  .experience__dot,
  .experience__card,
  .experience__cert { transition: none; }
}
</style>