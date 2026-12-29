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
const menuOpen = ref(false)
let observer: IntersectionObserver | null = null

const scrollTo = (id: string) => {
  menuOpen.value = false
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

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') menuOpen.value = false
}

const onResize = () => {
  if (window.innerWidth > 860) menuOpen.value = false
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onResize)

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
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onResize)
  observer?.disconnect()
})
</script>

<template>
  <header class="navigation" :class="{ 'navigation--scrolled': scrolled || menuOpen }">
    <div class="navigation__inner">
      <a href="#inicio" class="brand" @click.prevent="scrollTo('inicio')">
        <span class="brand__logo">OA</span>
        <span class="brand__name">Oscar Añamaco</span>
      </a>

      <button
        class="navigation__toggle"
        :class="{ 'navigation__toggle--open': menuOpen }"
        type="button"
        aria-controls="menu-principal"
        :aria-expanded="menuOpen"
        :aria-label="menuOpen ? 'Cerrar menú' : 'Abrir menú'"
        @click="menuOpen = !menuOpen"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav
        id="menu-principal"
        class="navigation__links"
        :class="{ 'navigation__links--open': menuOpen }"
        aria-label="Principal"
      >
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
    max-width: 1400px; // antes 1100px
    height: 5rem;
    margin: 0 auto;
    padding: 0 clamp(1.5rem, 4vw, 3rem);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__links {
    display: flex;
    align-items: center;
    gap: 1.75rem;
  }

  &__toggle {
    display: none;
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

@media (max-width: 860px) {
  .navigation__inner {
    height: 4rem;
    padding: 0 1rem;
  }

  .navigation__toggle {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 5px;
    width: 44px;
    height: 44px;
    padding: 0;
    background: transparent;
    border: 0;
    cursor: pointer;

    span {
      width: 24px;
      height: 2px;
      background: #fff;
      transition: transform 0.25s, opacity 0.25s;
    }

    &--open span:nth-child(1) {
      transform: translateY(7px) rotate(45deg);
    }

    &--open span:nth-child(2) {
      opacity: 0;
    }

    &--open span:nth-child(3) {
      transform: translateY(-7px) rotate(-45deg);
    }
  }

  .navigation__links {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    flex-direction: column;
    align-items: flex-start;
    gap: 0;
    padding: 0.5rem 1.5rem 1rem;
    background: rgba(10, 10, 16, 0.97);
    border-bottom: 1px solid rgba(75, 63, 160, 0.35);
    max-height: calc(100dvh - 4rem);
    overflow-y: auto;

    &--open {
      display: flex;
    }
  }

  .nav-link {
    padding: 0.75rem 0;
    font-size: 1rem;

    &--active::after {
      bottom: 6px;
    }
  }
}
</style>