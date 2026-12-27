<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const links = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'resumen', label: 'Resumen' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'portafolio', label: 'Portafolio' },
  { id: 'contacto', label: 'Contacto' },
]

const active = ref('inicio')
const scrolled = ref(false)
let observer: IntersectionObserver | null = null

const scrollTo = (id: string) => {
  if (id === 'inicio') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    history.pushState(null, '', window.location.pathname)
    return
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  history.pushState(null, '', `#${id}`)
}

const onScroll = () => {
  scrolled.value = window.scrollY > 20
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  // Marca como activo el link de la sección que está en el centro de la pantalla
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) active.value = e.target.id
      })
    },
    { rootMargin: '-50% 0px -50% 0px' },
  )
  links.forEach((l) => {
    const el = document.getElementById(l.id)
    if (el) observer!.observe(el)
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  observer?.disconnect()
})
</script>

<template>
  <header class="navigation" :class="{ 'navigation--scrolled': scrolled }">
    <div class="navigation__inner">
      <a href="#inicio" class="brand" @click.prevent="scrollTo('inicio')">
        <span class="brand__logo">OA</span>
        <span class="brand__name">Oscar Añamaco</span>
      </a>

      <nav class="navigation__links" aria-label="Principal">
        <a
          v-for="link in links"
          :key="link.id"
          :href="`#${link.id}`"
          class="nav-link"
          :class="{ 'nav-link--active': active === link.id }"
          @click.prevent="scrollTo(link.id)"
        >
          {{ link.label }}
        </a>
      </nav>
    </div>
  </header>
</template>

<style scoped lang="scss">
.navigation {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 50;
  background: transparent;
  border-bottom: 1px solid transparent;
  transition: background-color 0.3s, border-color 0.3s, backdrop-filter 0.3s;

  &--scrolled {
    background: rgba(10, 10, 16, 0.75);
    backdrop-filter: blur(12px);
    border-bottom-color: rgba(75, 63, 160, 0.35);
  }

  &__inner {
    max-width: 1100px;
    height: 5rem;
    margin: 0 auto;
    padding: 0 1.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__links {
    display: flex;
    align-items: center;
    gap: 1.75rem;
  }
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;

  &__logo {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background: var(--color-violet, #8b6cff);
    color: #0a0a10;
    font-family: var(--font-heading);
    font-size: 0.9rem;
    font-weight: 700;
  }

  &__name {
    font-family: var(--font-heading);
    font-size: 0.95rem;
    font-weight: 700;
    color: #fff;
  }
}

.nav-link {
  position: relative;
  padding: 0.4rem 0;
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 400;
  color: var(--color-muted, #b9b3dd);
  text-decoration: none;
  transition: color 0.25s;

  &:hover,
  &--active {
    color: #fff;
  }

  &--active::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 2px;
    border-radius: 2px;
    background: var(--color-accent, #22d3ee);
  }
}

@media (max-width: 768px) {
  .navigation__inner {
    height: 4rem;
    padding: 0 1rem;
  }

  .brand__name {
    display: none;
  }

  .navigation__links {
    gap: 1rem;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .nav-link {
    font-size: 0.8rem;
    white-space: nowrap;
  }
}
</style>