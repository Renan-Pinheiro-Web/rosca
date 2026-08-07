<script setup lang="ts">
import { RouterLink } from "vue-router";
import { storeToRefs } from "pinia";
import { CATEGORIES } from "@/types";
import { CATEGORY_LABELS } from "@/lib/format";
import { useQuoteStore } from "@/stores/quote";

const quote = useQuoteStore();
const { count } = storeToRefs(quote);
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-mist/90 backdrop-blur">
    <div class="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
      <RouterLink to="/" class="flex items-baseline gap-2">
        <span class="font-display text-xl font-semibold tracking-tight text-blueprint">Rosca</span>
        <span class="hidden font-mono text-[0.625rem] uppercase tracking-[0.14em] text-steel sm:block">
          Suprimentos industriais
        </span>
      </RouterLink>

      <nav aria-label="Categorias" class="hidden gap-6 md:flex">
        <RouterLink
          v-for="category in CATEGORIES"
          :key="category"
          :to="`/produtos?categoria=${category}`"
          class="text-sm text-steel transition-colors hover:text-blueprint"
        >
          {{ CATEGORY_LABELS[category] }}
        </RouterLink>
      </nav>

      <RouterLink
        to="/cotacao"
        class="relative inline-flex h-9 items-center gap-2 rounded-panel border border-line-strong bg-panel px-3 text-sm text-blueprint transition-colors hover:border-blueprint"
      >
        Cotação
        <span
          v-if="count > 0"
          class="inline-flex size-5 items-center justify-center rounded-full bg-signal font-mono text-[0.625rem] text-panel"
        >
          {{ count }}
        </span>
      </RouterLink>
    </div>
  </header>
</template>
