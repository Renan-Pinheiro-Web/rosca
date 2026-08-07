<script setup lang="ts">
defineProps<{ page: number; pageCount: number; total: number }>();
defineEmits<{ change: [page: number] }>();
</script>

<template>
  <nav
    v-if="pageCount > 1"
    aria-label="Paginação"
    class="flex items-center justify-between gap-4 pt-2"
  >
    <p class="font-mono text-xs text-steel">
      Página {{ page }} de {{ pageCount }} · {{ total }} itens
    </p>
    <div class="flex gap-2">
      <button
        type="button"
        class="rounded-panel border border-line-strong bg-panel px-3 py-1.5 text-xs text-blueprint transition-colors hover:border-blueprint disabled:opacity-40"
        :disabled="page <= 1"
        @click="$emit('change', page - 1)"
      >
        Anterior
      </button>
      <button
        type="button"
        class="rounded-panel border border-line-strong bg-panel px-3 py-1.5 text-xs text-blueprint transition-colors hover:border-blueprint disabled:opacity-40"
        :disabled="page >= pageCount"
        @click="$emit('change', page + 1)"
      >
        Próxima
      </button>
    </div>
  </nav>
</template>
