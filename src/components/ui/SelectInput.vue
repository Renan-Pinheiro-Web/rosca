<script setup lang="ts">
import { cn } from "@/lib/cn";

withDefaults(
  defineProps<{ id: string; modelValue: string | undefined; invalid?: boolean }>(),
  { invalid: false },
);

defineEmits<{ "update:modelValue": [value: string] }>();
</script>

<template>
  <select
    :id="id"
    :value="modelValue"
    :aria-invalid="invalid"
    :class="
      cn(
        'h-10 w-full appearance-none rounded-panel border bg-panel px-3 pr-8 text-sm text-blueprint focus:outline-none',
        invalid ? 'border-stop' : 'border-line focus:border-blueprint-600',
      )
    "
    @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
  >
    <slot />
  </select>
</template>
