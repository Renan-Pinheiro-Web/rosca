<script setup lang="ts">
import { cn } from "@/lib/cn";

withDefaults(
  defineProps<{
    id: string;
    modelValue: string | undefined;
    type?: string;
    placeholder?: string;
    invalid?: boolean;
    maxlength?: number;
  }>(),
  { type: "text", invalid: false },
);

defineEmits<{ "update:modelValue": [value: string] }>();
</script>

<template>
  <input
    :id="id"
    :type="type"
    :value="modelValue"
    :placeholder="placeholder"
    :maxlength="maxlength"
    :aria-invalid="invalid"
    :aria-describedby="invalid ? `${id}-error` : undefined"
    :class="
      cn(
        'h-10 w-full rounded-panel border bg-panel px-3 text-sm text-blueprint placeholder:text-steel focus:outline-none',
        invalid ? 'border-stop focus:border-stop' : 'border-line focus:border-blueprint-600',
      )
    "
    @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>
