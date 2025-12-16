<script setup lang="ts">

</script>

<template>
    <link href="/src/style.css" rel="stylesheet">
    <div class="hexagon">
        <div class="hexagon-in1">
        <div class="hexagon-in2">
            <slot></slot>
        </div>
        </div>
    </div>
    <p class="text-3xl font-bold text-center">hexagon</p>
</template>
