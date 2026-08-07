<script setup lang="ts">
defineProps<{
  label: string;
  name: string;
  error?: string;
  hint?: string;
}>();
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label :for="name" class="tag">{{ label }}</label>
    <slot :name="name" />
    <p v-if="error" :id="`${name}-error`" role="alert" class="text-xs text-stop">{{ error }}</p>
    <p v-else-if="hint" class="text-xs text-steel">{{ hint }}</p>
  </div>
</template>
