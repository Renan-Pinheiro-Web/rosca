<script setup lang="ts">
import { RouterLink } from "vue-router";
import { CATEGORIES } from "@/types";
import { CATEGORY_LABELS } from "@/lib/format";
</script>

<template>
  <footer class="mt-20 border-t border-line bg-panel">
    <div class="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:grid-cols-3 sm:px-8">
      <div class="space-y-3">
        <p class="font-display text-lg font-semibold tracking-tight text-blueprint">Rosca</p>
        <p class="max-w-xs text-sm text-steel">
          Fixadores, ferramentas e componentes para manutenção industrial, com preço por volume.
        </p>
      </div>

      <nav aria-label="Linhas" class="space-y-3">
        <p class="tag">Linhas</p>
        <ul class="space-y-2 text-sm">
          <li v-for="category in CATEGORIES" :key="category">
            <RouterLink
              :to="`/produtos?categoria=${category}`"
              class="text-steel transition-colors hover:text-blueprint"
            >
              {{ CATEGORY_LABELS[category] }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <div class="space-y-3">
        <p class="tag">Atendimento</p>
        <p class="text-sm text-steel">
          Cotações respondidas em até 1 dia útil. Pedido mínimo por item, faturamento para CNPJ.
        </p>
      </div>
    </div>

    <div class="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 border-t border-line px-5 py-5 sm:px-8">
      <p class="font-mono text-xs text-steel">Projeto de demonstração · dados fictícios</p>
      <p class="font-mono text-xs text-steel">Vue 3 · TypeScript · Pinia</p>
    </div>
  </footer>
</template>
