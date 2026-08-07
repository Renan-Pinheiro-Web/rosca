<script setup lang="ts">
defineProps<{ eyebrow?: string; title: string; description?: string }>();
</script>

<template>
  <div class="flex flex-wrap items-end justify-between gap-4">
    <div class="space-y-2">
      <p v-if="eyebrow" class="tag">{{ eyebrow }}</p>
      <h1 class="font-display text-2xl font-semibold tracking-tight text-blueprint sm:text-3xl">
        {{ title }}
      </h1>
      <p v-if="description" class="max-w-xl text-sm text-steel">{{ description }}</p>
    </div>
    <slot name="action" />
  </div>
</template>
