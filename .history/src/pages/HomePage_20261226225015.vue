<script setup lang="ts">
import HeroSection from '../components/sections/HeroSection.vue';
import PortfolioSection from '../components/sections/PortfolioSection.vue';
import ResumeSection from '../components/sections/ResumeSection.vue';
import SkillsSection from '../components/sections/SkillsSection.vue';
import ContactSection from '../components/sections/ContactSection.vue';
import ExperienceSection from '../components/sections/ExperienceSectionSection.vue';



// Importando el fondo-purple

</script>

<template>
   <div class="container">
        <section class="section-hero" id="hero">
            <HeroSection />
        </section>

        <section class="section-resume" id="resume">
            <ResumeSection />
        </section>
  
        <section class="section-skills" id="skills">
             <SkillsSection />
        </section>

        <section class="section-experience" id="experience">
             <ExperienceSection />
        </section>
        <section class="portfolio-section" id="portfolio">
            <PortfolioSection 
            />
        </section>
        <section class="section-contact" id="contact">
            <ContactSection 
            />
        </section>
   </div>
</template>

<style lang="scss">
</style>