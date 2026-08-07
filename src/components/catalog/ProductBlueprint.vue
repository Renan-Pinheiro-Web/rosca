<script setup lang="ts">
import { computed } from "vue";
import type { Category } from "@/types";

const props = defineProps<{ category: Category; seed?: string }>();

const rotation = computed(() => {
  const seed = props.seed ?? "";
  return ([...seed].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 20) - 10;
});
</script>

<template>
  <svg viewBox="0 0 200 200" role="presentation" class="size-full blueprint-grid bg-panel">
    <g
      :transform="`rotate(${rotation} 100 100)`"
      fill="none"
      stroke="var(--color-blueprint-600)"
      stroke-width="1.5"
    >
      <template v-if="category === 'fixadores'">
        <path d="M78 44 h44 v16 l-8 8 v60 l-14 20 -14 -20 v-60 l-8 -8 z" />
        <line x1="86" y1="76" x2="114" y2="76" />
        <line x1="86" y1="90" x2="114" y2="90" />
        <line x1="86" y1="104" x2="114" y2="104" />
        <line x1="86" y1="118" x2="114" y2="118" />
        <circle cx="100" cy="52" r="3" fill="var(--color-signal)" stroke="none" />
      </template>

      <template v-else-if="category === 'ferramentas'">
        <circle cx="100" cy="100" r="50" />
        <circle cx="100" cy="100" r="14" />
        <line x1="100" y1="50" x2="100" y2="64" />
        <line x1="100" y1="136" x2="100" y2="150" />
        <line x1="50" y1="100" x2="64" y2="100" />
        <line x1="136" y1="100" x2="150" y2="100" />
        <path d="M100 86 l12 8 -12 8 -12 -8 z" fill="var(--color-signal)" stroke="none" />
      </template>

      <template v-else-if="category === 'vedacao'">
        <circle cx="100" cy="100" r="52" />
        <circle cx="100" cy="100" r="34" />
        <circle
          cx="100"
          cy="100"
          r="43"
          stroke="var(--color-signal)"
          stroke-dasharray="4 6"
        />
      </template>

      <template v-else>
        <circle cx="100" cy="100" r="30" />
        <circle cx="100" cy="100" r="9" />
        <g stroke-width="1.5">
          <line
            v-for="index in 12"
            :key="index"
            :x1="100 + Math.cos((index * Math.PI) / 6) * 30"
            :y1="100 + Math.sin((index * Math.PI) / 6) * 30"
            :x2="100 + Math.cos((index * Math.PI) / 6) * 44"
            :y2="100 + Math.sin((index * Math.PI) / 6) * 44"
          />
        </g>
        <circle cx="100" cy="100" r="44" stroke="var(--color-signal)" />
      </template>
    </g>
  </svg>
</template>
