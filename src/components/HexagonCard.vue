<script setup lang="ts">
const props = defineProps({
  // Nota: Invertí las dimensiones por defecto para que se vea proporcional
  width: { type: String, default: '150px' }, 
  height: { type: String, default: '130px' },
  fillColor: { type: String, default: '#e0e0e0' },
  borderColor: { type: String, default: '#000' },
  borderWidth: { type: Number, default: 2 },
});
</script>

<template>
  <div
    class="relative flex items-center justify-center transition-transform duration-300 hover:scale-105 group"
    :style="{ width: props.width, height: props.height }"
  >
    <svg
      class="absolute inset-0 w-full h-full overflow-visible"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <polygon
        points="0 50, 25 0, 75 0, 100 50, 75 100, 25 100"
        :fill="props.fillColor"
        :stroke="props.borderColor"
        :stroke-width="props.borderWidth"
        vector-effect="non-scaling-stroke"
      />
    </svg>

    <div
      class="relative z-10 w-full h-full flex flex-col items-center justify-center p-4"
      style="clip-path: polygon(0% 50%, 25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%);"
    >
      <slot>
        <div class="text-center">
          <span class="block font-bold text-gray-800">Flat</span>
          <span class="text-xs text-gray-600">Top</span>
        </div>
      </slot>
    </div>
  </div>
</template>