<script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'
import HexagonCard from './components/HexagonCard.vue'
</script>

<template>
  <link href="/src/style.css" rel="stylesheet">
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="/vite.svg" class="h-24 p-6 transition-filter duration-300 hover:drop-shadow-[0_0_2em_#646cffaa]" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="./assets/vue.svg" class="h-24 p-6 transition-filter duration-300 hover:drop-shadow-[0_0_2em_#42b883aa]" alt="Vue logo" />
    </a>
  </div>
  <p class="text-3xl font-bold text-center">hola</p>
  <HelloWorld msg="Vite + Vue" />
  <div class="">
      <HexagonCard 
        width="200px" 
        height="180px" 
        backgroundColor="#a0c4ff" 
        borderColor="#0000ff" 
        borderWidth="3px" 
        content="Custom Hexagon" 
    />
  </div>
</template>
