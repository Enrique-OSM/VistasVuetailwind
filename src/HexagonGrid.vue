<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import HexagonCard from './components/HexagonCard.vue' // Tu componente anterior

// 1. Datos Mock (Simulación de 12 elementos)
const items = ref(Array.from({ length: 13 }, (_, i) => ({
  id: i,
  title: `Elemento ${i + 1}`,
  img: `https://picsum.photos/seed/${i}/200`,
  type: i % 2 === 0 ? 'fire' : 'water' 
})));

// 2. Sistema de Responsividad Manual
// Detectamos el ancho para cambiar la lógica de agrupamiento
const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1024);

const updateWidth = () => {
  windowWidth.value = window.innerWidth;
};

onMounted(() => window.addEventListener('resize', updateWidth));
onUnmounted(() => window.removeEventListener('resize', updateWidth));

// 3. Lógica Maestra del Panal
// Define cuántos hexágonos van por fila según el ancho
const gridPattern = computed(() => {
  if (windowWidth.value < 768) return [1]; // Móvil: 1 por fila (columna vertical)
  if (windowWidth.value < 1024) return [2, 1]; // Tablet: 2 luego 1
  return [3, 2]; // Escritorio: 3 luego 2 (lo que pediste)
});

// 4. Procesador de Filas
// Convierte la lista plana [1,2,3,4,5...] en grupos [[1,2,3], [4,5], [6,7,8]...]
const hexagonRows = computed(() => {
  const rows = [];
  let currentIndex = 0;
  let patternIndex = 0;

  while (currentIndex < items.value.length) {
    // Cuántos elementos tocan en esta fila según el patrón actual
    const count = gridPattern.value[patternIndex % gridPattern.value.length];
    
    // Cortamos los elementos del array original
    const chunk = items.value.slice(currentIndex, currentIndex + count);
    rows.push(chunk);
    
    // Avanzamos los índices
    currentIndex += count;
    patternIndex++;
  }
  return rows;
});
</script>

<template>
  <div class="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-10">
    
    <div class="flex flex-col items-center">
      <div 
        v-for="(row, rowIndex) in hexagonRows" 
        :key="rowIndex"
        class="flex justify-center gap-4 transition-all duration-500"
        :class="{
          // Margen negativo vertical para encajar el panal
          // Ajusta '-mt-8' según la altura de tu hexágono para cerrar el hueco vertical
          '-mt-8': rowIndex > 0 
        }"
      >
        <HexagonCard
          v-for="item in row"
          :key="item.id"
          width="160px"
          height="140px"
          border-color="#cbd5e1"
          fill-color="#fff"
          class="hover:z-50 relative" 
        >
          <div class="flex flex-col items-center text-slate-800 gap-1">
            <img :src="item.img" class="w-12 h-12 rounded-full object-cover border border-slate-300 shadow-sm" />
            <span class="text-xs font-bold">{{ item.title }}</span>
          </div>
        </HexagonCard>
      </div>
    </div>

  </div>
</template>

<style scoped>
/* Opcional: Animación de entrada para que se vea pro al cargar.
  Vue Transition Group podría usarse aquí para algo más complejo.
*/
</style>