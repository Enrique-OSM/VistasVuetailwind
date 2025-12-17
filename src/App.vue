<script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'
import HexagonCard from './components/HexagonCard.vue'
</script>

<template>
   <nav class="flex gap-4 p-4 bg-gray-100">
    <RouterLink to="/" class="text-blue-500 hover:underline">Home</RouterLink>
    <RouterLink to="/hexagon" class="text-blue-500 hover:underline">Hexagon Grid</RouterLink>
  </nav>
  <router-view />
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
        content="Custom Hexagon" 
    >
      Hexagon Content
    </HexagonCard>
    <HexagonCard 
  width="240px" 
  height="210px" 
  fillColor="#f8fafc" 
  borderColor="#3b82f6"
>
  <div class="flex flex-col items-center gap-2 text-slate-700">
    
    <svg 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      class="text-amber-500 drop-shadow-sm"
    >
      <path 
        d="M2 20h20 L12 4 z" 
        fill="currentColor" 
        stroke="#b45309" 
        stroke-width="2" 
        stroke-linejoin="round"
      />
      <circle cx="12" cy="14" r="3" fill="white" />
    </svg>

    <div class="relative group">
      <img 
        src="https://i.pravatar.cc/150?img=11" 
        alt="User Avatar" 
        class="w-16 h-16 rounded-full border-2 border-blue-200 shadow-md object-cover transition-transform group-hover:scale-110"
      />
      <span class="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
    </div>

    <div class="flex items-center gap-1 text-xs font-bold text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">
      <span>Pro User</span>
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 20 20" 
        fill="currentColor" 
        class="w-3 h-3"
      >
        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
      </svg>
    </div>

  </div>
  </HexagonCard>
  </div>
</template>
