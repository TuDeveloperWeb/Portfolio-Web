<script setup lang="ts">
import { onBeforeUnmount, reactive, ref } from 'vue'
import {
  mdiContentCopy,
  mdiEmailOutline,
  mdiFacebook,
  mdiGithub,
  mdiLinkedin,
  mdiMapMarkerOutline,
  mdiPhoneOutline,
  mdiWhatsapp,
} from '@mdi/js'

/* ---------- Datos de contacto ---------- */
const profile = {
  name: 'Oscar Añamaco Ruiz',
  role: 'Ingeniero de Sistemas',
  location: '[Ciudad, País]',
  email: 'ruis_16@hotmail.com',
  phone: '913 747 698',
  // Teléfono con código de país, sin espacios ni "+": se usa para tel: y WhatsApp
  phoneIntl: '51913747698',
}

const socials = [
  { name: 'Facebook', href: 'https://facebook.com/[tu-usuario]', icon: mdiFacebook },
  { name: 'WhatsApp', href: `https://wa.me/${profile.phoneIntl}`, icon: mdiWhatsapp },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/[tu-usuario]', icon: mdiLinkedin },
  { name: 'GitHub', href: 'https://github.com/[tu-usuario]', icon: mdiGithub },
]

/* ---------- Copiar correo y teléfono ---------- */
type CopyKind = 'email' | 'phone'

const copied = ref<CopyKind | null>(null)
let copiedTimer: ReturnType<typeof setTimeout> | undefined

const copy = async (kind: CopyKind, text: string) => {
  try {
    await navigator.clipboard.writeText(text)
    copied.value = kind
    clearTimeout(copiedTimer)
    copiedTimer = setTimeout(() => (copied.value = null), 1800)
  } catch {
    // Si el navegador bloquea el portapapeles, el enlace sigue funcionando
  }
}

onBeforeUnmount(() => clearTimeout(copiedTimer))

/* ---------- Formulario ---------- */
// El formulario se envía a un servicio externo (por ejemplo Formspree).
// Pon la URL en el archivo .env:  VITE_CONTACT_ENDPOINT=https://formspree.io/f/xxxxxxx
const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined

type Status = 'idle' | 'sending' | 'sent' | 'error'

const status = ref<Status>('idle')
// "website" es un campo trampa para bots: una persona real nunca lo llena
const form = reactive({ name: '', email: '', message: '', website: '' })
const errors = reactive({ name: '', email: '', message: '' })

const validate = () => {
  errors.name = form.name.trim() ? '' : 'Escribe tu nombre.'
  errors.email = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())
    ? ''
    : 'Escribe un correo válido.'
  errors.message = form.message.trim() ? '' : 'Cuéntame en qué te puedo ayudar.'
  return !errors.name && !errors.email && !errors.message
}

const submit = async () => {
  if (!validate()) return
  if (form.website) {
    status.value = 'sent' // bot: se simula el éxito sin enviar nada
    return
  }
  if (!endpoint) {
    status.value = 'error'
    return
  }

  status.value = 'sending'
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      }),
    })
    if (!response.ok) throw new Error('Respuesta no válida')
    status.value = 'sent'
  } catch {
    status.value = 'error'
  }
}

const reset = () => {
  Object.assign(form, { name: '', email: '', message: '', website: '' })
  Object.assign(errors, { name: '', email: '', message: '' })
  status.value = 'idle'
}
</script>

<template>
  <section id="contacto" class="contact">
    <div class="contact__container">
      <header class="contact__header">
        <span class="contact__eyebrow">Contacto</span>
        <h2 class="contact__title">Trabajemos juntos</h2>
      </header>

      <div class="contact__panel">
        <!-- Datos de contacto -->
        <div class="contact__info">
          <div class="contact__who">
            <h3 class="contact__subtitle">Póngase en contacto</h3>
            <span class="contact__name">{{ profile.name }}</span>
            <span class="contact__role">{{ profile.role }}</span>
          </div>

          <ul class="contact__list">
            <li class="contact__item">
              <svg class="contact__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path :d="mdiMapMarkerOutline" />
              </svg>
              <span class="contact__value">{{ profile.location }}</span>
            </li>

            <li class="contact__item">
              <svg class="contact__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path :d="mdiEmailOutline" />
              </svg>
              <a class="contact__value contact__value--link" :href="`mailto:${profile.email}`">
                {{ profile.email }}
              </a>
              <button
                class="contact__copy"
                type="button"
                :aria-label="`Copiar el correo ${profile.email}`"
                @click="copy('email', profile.email)"
              >
                <svg class="contact__icon contact__icon--small" viewBox="0 0 24 24" aria-hidden="true">
                  <path :d="mdiContentCopy" />
                </svg>
                {{ copied === 'email' ? '¡Copiado!' : 'Copiar' }}
              </button>
            </li>

            <li class="contact__item">
              <svg class="contact__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path :d="mdiPhoneOutline" />
              </svg>
              <a class="contact__value contact__value--link" :href="`tel:+${profile.phoneIntl}`">
                {{ profile.phone }}
              </a>
              <button
                class="contact__copy"
                type="button"
                :aria-label="`Copiar el teléfono ${profile.phone}`"
                @click="copy('phone', profile.phone)"
              >
                <svg class="contact__icon contact__icon--small" viewBox="0 0 24 24" aria-hidden="true">
                  <path :d="mdiContentCopy" />
                </svg>
                {{ copied === 'phone' ? '¡Copiado!' : 'Copiar' }}
              </button>
            </li>
          </ul>

          <ul class="contact__socials" aria-label="Redes sociales">
            <li v-for="social in socials" :key="social.name">
              <a
                class="contact__social"
                :href="social.href"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="social.name"
              >
                <svg class="contact__icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path :d="social.icon" />
                </svg>
                {{ social.name }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Formulario -->
        <div class="contact__form-wrap">
          <h3 class="contact__subtitle">Contáctenos</h3>

          <div v-if="status === 'sent'" class="contact__success" role="status">
            <span class="contact__success-title">¡Mensaje enviado!</span>
            <p class="contact__success-text">
              Gracias, {{ form.name }}. Te responderé a {{ form.email }} lo antes posible.
            </p>
            <button class="contact__button contact__button--ghost" type="button" @click="reset">
              Enviar otro mensaje
            </button>
          </div>

          <form v-else class="contact__form" novalidate @submit.prevent="submit">
            <div class="contact__field">
              <label class="contact__label" for="contact-name">Nombre</label>
              <input
                id="contact-name"
                v-model="form.name"
                class="contact__input"
                type="text"
                autocomplete="name"
                placeholder="Tu nombre"
                :aria-invalid="!!errors.name"
                aria-describedby="contact-name-error"
              />
              <span id="contact-name-error" class="contact__error">{{ errors.name }}</span>
            </div>

            <div class="contact__field">
              <label class="contact__label" for="contact-email">Correo</label>
              <input
                id="contact-email"
                v-model="form.email"
                class="contact__input"
                type="email"
                autocomplete="email"
                placeholder="tu@correo.com"
                :aria-invalid="!!errors.email"
                aria-describedby="contact-email-error"
              />
              <span id="contact-email-error" class="contact__error">{{ errors.email }}</span>
            </div>

            <div class="contact__field">
              <label class="contact__label" for="contact-message">Mensaje</label>
              <textarea
                id="contact-message"
                v-model="form.message"
                class="contact__input contact__input--area"
                rows="4"
                placeholder="Cuéntame sobre tu proyecto"
                :aria-invalid="!!errors.message"
                aria-describedby="contact-message-error"
              />
              <span id="contact-message-error" class="contact__error">{{ errors.message }}</span>
            </div>

            <!-- Campo trampa para bots: oculto a las personas y a los lectores de pantalla -->
            <div class="contact__trap" aria-hidden="true">
              <label for="contact-website">No llenar este campo</label>
              <input id="contact-website" v-model="form.website" type="text" tabindex="-1" autocomplete="off" />
            </div>

            <p v-if="status === 'error'" class="contact__alert" role="alert">
              No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme directamente a
              {{ profile.email }}.
            </p>

            <button
              class="contact__button contact__button--primary"
              type="submit"
              :disabled="status === 'sending'"
            >
              {{ status === 'sending' ? 'Enviando…' : 'Enviar mensaje' }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.contact {
  padding: 6rem 1.5rem;
  background: var(--color-bg-alt);
  color: var(--color-text);

  &__container {
    display: flex;
    flex-direction: column;
    gap: 2.5rem;
    max-width: 1040px;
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

  &__panel {
    display: flex;
    flex-wrap: wrap;
    overflow: hidden;
    border: 1px solid var(--color-border);
    border-radius: 24px;
  }

  &__info,
  &__form-wrap {
    display: flex;
    flex: 1 1 400px;
    flex-direction: column;
    gap: 1.75rem;
    min-width: 0;
    padding: 2.5rem;
    box-sizing: border-box;
  }

  &__info { background: var(--color-surface); }
  &__form-wrap { background: var(--color-bg); }

  &__subtitle {
    margin: 0;
    font-family: var(--font-heading);
    font-size: 1.75rem;
  }

  &__who {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  &__name { font-size: 1.1rem; }

  &__role {
    font-style: italic;
    color: var(--color-accent);
  }

  /* Lista de datos */
  &__list {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    min-height: 48px;
  }

  &__icon {
    flex: 0 0 auto;
    width: 22px;
    height: 22px;
    fill: var(--color-accent);

    &--small {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
  }

  &__value {
    flex: 1 1 auto;
    min-width: 0;
    overflow-wrap: anywhere;

    &--link {
      color: var(--color-text);
      text-decoration: none;

      &:hover { color: var(--color-accent); }
    }
  }

  &__copy {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-height: 44px;
    padding: 0 0.9rem;
    font: inherit;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--color-accent);
    background: transparent;
    border: 1px solid transparent;
    border-radius: 10px;
    cursor: pointer;
    transition: background 0.2s;

    &:hover { background: var(--color-surface-2); }
  }

  /* Redes */
  &__socials {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin: auto 0 0;
    padding: 0;
    list-style: none;
  }

  &__social {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 44px;
    padding: 0 1.1rem;
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--color-text);
    text-decoration: none;
    background: var(--color-surface-2);
    border-radius: 999px;
    transition: transform 0.2s;

    &:hover { transform: translateY(-2px); }

    .contact__icon {
      width: 20px;
      height: 20px;
    }
  }

  /* Formulario */
  &__form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  &__field {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  &__label {
    font-size: 0.875rem;
    color: var(--color-muted);
  }

  &__input {
    width: 100%;
    min-height: 48px;
    padding: 0.75rem 1rem;
    box-sizing: border-box;
    font: inherit;
    color: var(--color-text);
    background: var(--color-bg);
    border: 1px solid var(--color-border);
    border-radius: 12px;

    &:focus-visible {
      outline: 2px solid var(--color-violet);
      outline-offset: 1px;
    }

    &[aria-invalid='true'] { border-color: #ff9db5; }

    &--area {
      min-height: 120px;
      resize: vertical;
    }
  }

  &__error {
    min-height: 1rem;
    font-size: 0.8rem;
    color: #ff9db5;
  }

  &__trap {
    position: absolute;
    left: -9999px;
    width: 1px;
    height: 1px;
    overflow: hidden;
  }

  &__alert {
    margin: 0;
    padding: 0.9rem 1rem;
    font-size: 0.9rem;
    line-height: 1.5;
    color: #ffc2d1;
    background: rgba(255, 157, 181, 0.1);
    border: 1px solid #ff9db5;
    border-radius: 12px;
  }

  &__button {
    min-height: 48px;
    padding: 0 1.5rem;
    font: inherit;
    font-size: 1rem;
    font-weight: 700;
    border: 1px solid transparent;
    border-radius: 12px;
    cursor: pointer;
    transition: transform 0.2s, opacity 0.2s;

    &:hover:not(:disabled) { transform: translateY(-2px); }
    &:disabled { cursor: progress; opacity: 0.6; }

    &--primary {
      color: var(--color-bg);
      background: var(--color-accent);
    }

    &--ghost {
      align-self: flex-start;
      color: var(--color-text);
      background: transparent;
      border-color: var(--color-violet);
    }
  }

  /* Mensaje de éxito */
  &__success {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 1.75rem;
    background: var(--color-surface);
    border: 1px solid var(--color-accent);
    border-radius: 16px;
  }

  &__success-title {
    font-family: var(--font-heading);
    font-size: 1.4rem;
    font-weight: 700;
    color: var(--color-accent);
  }

  &__success-text {
    margin: 0;
    line-height: 1.6;
  }
}

@media (prefers-reduced-motion: reduce) {
  .contact__button,
  .contact__social,
  .contact__copy { transition: none; }
}
</style>