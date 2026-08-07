<script setup lang="ts">
defineProps<{ title: string; description: string }>();
</script>

<template>
  <div
    class="flex flex-col items-center gap-3 border border-dashed border-line-strong bg-panel px-6 py-16 text-center"
  >
    <h3 class="font-display text-lg text-blueprint">{{ title }}</h3>
    <p class="max-w-sm text-sm text-steel">{{ description }}</p>
    <slot />
  </div>
</template>
