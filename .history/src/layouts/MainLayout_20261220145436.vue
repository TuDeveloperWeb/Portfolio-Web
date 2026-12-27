<script setup lang="ts">
import NavLinks from '../components/navigation/NavLinks.vue';


</script>

<template>
    <div class="app-container">
        <!-- NavLinks -->
        <NavLinks/>
        
        <main>
            <router-view /> 
        </main>

    </div>

</template>

<style lang="scss">





</style>