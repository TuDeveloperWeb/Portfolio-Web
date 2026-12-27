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
    width: 90%;
    margin: 0 auto;

    &__title {
        @include section-title;

    }

    &__container {
        display: flex;
        width: 100%;
        align-items: center;
        justify-content: center;
    }

    &__grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 20px 30px;
        width: 100%;
        max-width: 1200px; // Ajusta este valor según el ancho máximo deseado
    }

    &__card {
        background-color: #140B1B;
        border: 2px solid #3f266b; // púrpura
        border-radius: 12px;
        width: 150px;
        height: 150px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        transition: transform 0.3s ease, box-shadow 0.3s ease;

        &:hover {
            transform: translateY(-5px);
            box-shadow: 0 4px 20px rgba(124, 58, 237, 0.3);
            cursor: pointer;
        }
    }

    &__icon {
        margin-bottom: 10px;
        padding-top: 30px;


        svg {
            width: 60px;
            height: 60px;
            fill: #c084fc; // púrpura suave
            transition: fill 0.3s ease;

            .skills__card:hover & {
                fill: #a855f7;
                cursor: pointer;
            }
        }
    }

    &__name {
        font-size: 1rem;
        font-weight: 600;
        color: #e0e0e0;
        text-align: center;
    }
}
</style>
