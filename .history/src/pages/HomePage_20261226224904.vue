<script setup lang="ts">
import HeroSection from '../components/sections/HeroSection.vue';
import PortfolioSection from '../components/sections/PortfolioSection.vue';
import ResumeSection from '../components/sections/ResumeSection.vue';
import SkillsSection from '../components/sections/SkillsSection.vue';
import ContactSection from '../components/sections/ContactSection.vue';
import { Experience } from '../../.history/src/types/index_20261224231619';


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
             <Experience />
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