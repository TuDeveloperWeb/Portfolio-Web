<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { computed, ref } from 'vue'

type SkillCategory = 'Frontend' | 'Backend' | 'Datos' | 'Herramientas'

interface Skill {
    name: string
    category: SkillCategory
    icon: string // nombre del ícono en Iconify
}

// Datos
const categories: Array<'Todo' | SkillCategory> = [
    'Todo',
    'Frontend',
    'Backend',
    'Datos',
    'Herramientas',
]
const skills: Skill[] = [
    // Frontend
    { name: 'HTML', category: 'Frontend', icon: 'devicon-plain:html5' },
    { name: 'CSS', category: 'Frontend', icon: 'devicon-plain:css3' },
    { name: 'JavaScript', category: 'Frontend', icon: 'devicon-plain:javascript' },
    { name: 'TypeScript', category: 'Frontend', icon: 'devicon-plain:typescript' },
    { name: 'Vue.js', category: 'Frontend', icon: 'devicon-plain:vuejs' },
    { name: 'React.js', category: 'Frontend', icon: 'devicon-plain:react' },
    { name: 'Vuetify', category: 'Frontend', icon: 'devicon-plain:vuetify' },
    { name: 'Bootstrap', category: 'Frontend', icon: 'devicon-plain:bootstrap' },
    { name: 'Sass', category: 'Frontend', icon: 'devicon-plain:sass' },
    // Backend
    { name: 'PHP', category: 'Backend', icon: 'devicon-plain:php' },
    { name: 'Laravel', category: 'Backend', icon: 'devicon-plain:laravel' },
    { name: 'Node.js', category: 'Backend', icon: 'devicon-plain:nodejs' },
    { name: 'Python', category: 'Backend', icon: 'devicon-plain:python' },
    { name: 'REST API', category: 'Backend', icon: 'mdi:api' },
    // Datos
    { name: 'MySQL', category: 'Datos', icon: 'devicon-plain:mysql' },
    { name: 'PostgreSQL', category: 'Datos', icon: 'devicon-plain:postgresql' },
    { name: 'SQL Server', category: 'Datos', icon: 'devicon-plain:microsoftsqlserver' },
    { name: 'Power BI', category: 'Datos', icon: 'mdi:chart-bar' },
    // Herramientas
    { name: 'Git', category: 'Herramientas', icon: 'devicon-plain:git' },
    { name: 'Docker', category: 'Herramientas', icon: 'devicon-plain:docker' },
    { name: 'AWS', category: 'Herramientas', icon: 'devicon-plain:amazonwebservices' },
    { name: 'Linux', category: 'Herramientas', icon: 'devicon-plain:linux' },
    { name: 'Scrum', category: 'Herramientas', icon: 'mdi:account-group' },
    { name: 'Office', category: 'Herramientas', icon: 'mdi:microsoft-office' },
]

const activeCategory = ref<(typeof categories)[number]>('Todo')

const isVisible = (category: SkillCategory) =>
  activeCategory.value === 'Todo' || activeCategory.value === category

const shownCount = computed(
  () => skills.filter((skill) => isVisible(skill.category)).length,
)


</script>

<template>
    <section id="habilidades" class="skills">
        <div class="skills__container">
            <header class="skills__header">
                <span class="skills__eyebrow">Habilidades</span>
                <h2 class="skills__title">Mi stack técnico</h2>
                <p class="skills__count" aria-live="polite">
                    Mostrando {{ shownCount }} de {{ skills.length }}
                </p>
            </header>

            <div class="skills__filters" role="group" aria-label="Filtrar habilidades por categoría">
                <button v-for="category in categories" :key="category" class="skills__filter"
                    :class="{ 'skills__filter--active': category === activeCategory }" type="button"
                    :aria-pressed="category === activeCategory" @click="activeCategory = category">
                    {{ category }}
                </button>
            </div>

            <ul class="skills__grid">
                <li v-for="skill in skills" :key="skill.name" class="skills__card"
                    :class="{ 'skills__card--dimmed': !isVisible(skill.category) }">
                    <span class="skills__icon">
                        <Icon :icon="skill.icon" width="28" height="28" aria-hidden="true" />
                    </span>
                    <span class="skills__name">{{ skill.name }}</span>
                    <span class="skills__category">{{ skill.category }}</span>
                </li>
            </ul>
        </div>
    </section>
</template>

<style lang="scss" scoped>
.skills {
  padding: 6rem 1.5rem;
  background: var(--color-bg-alt);
  color: var(--color-text);

  &__container {
    display: flex;
    flex-direction: column;
    gap: 2.5rem;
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

  &__count {
    margin: 0;
    color: var(--color-muted);
  }

  &__filters {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.6rem;
  }

  &__filter {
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

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 1rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    padding: 1.4rem 0.75rem;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 16px;
    transition: transform 0.2s, background 0.2s, opacity 0.25s, border-color 0.25s;

    &:hover {
      transform: translateY(-4px);
      background: var(--color-surface-2);
    }

    &--dimmed {
      opacity: 0.28;
      border-color: rgba(75, 63, 160, 0.3);
    }
  }

  &__icon {
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    color: #c9bbff;
    background: rgba(139, 108, 255, 0.18);
    border-radius: 12px;
  }

  &__name {
    font-size: 0.95rem;
    font-weight: 600;
  }

  &__category {
    font-size: 0.75rem;
    color: var(--color-muted);
  }
}

@media (prefers-reduced-motion: reduce) {
  .about__tab,
  .about__button,
  .skills__card,
  .skills__filter { transition: none; }
}
</style>
