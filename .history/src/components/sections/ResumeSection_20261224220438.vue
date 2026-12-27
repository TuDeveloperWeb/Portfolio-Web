<template>
  <div>
    Hola
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, onUnmounted } from 'vue';


const particlesRef = ref<HTMLElement | null>(null);


onMounted(async () => {
  if (!particlesRef.value) return;



});

onUnmounted(() => {

});
</script>

<style scoped>
#particles-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}
</style>