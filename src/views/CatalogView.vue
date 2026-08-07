<script setup lang="ts">
import { computed } from "vue";
import ProductFilters from "@/components/catalog/ProductFilters.vue";
import ProductGrid from "@/components/catalog/ProductGrid.vue";
import AppPagination from "@/components/ui/AppPagination.vue";
import EmptyState from "@/components/ui/EmptyState.vue";
import PageHeading from "@/components/layout/PageHeading.vue";
import { useQueryFilters } from "@/composables/useQueryFilters";
import { buildProductQuery, sortByBasePrice } from "@/lib/product-query";
import { listProducts } from "@/data/repository";
import { CATEGORY_LABELS } from "@/lib/format";
import { CATEGORIES, type Category } from "@/types";

const { route, setFilters } = useQueryFilters();

const result = computed(() => listProducts(buildProductQuery(route.query)));

const items = computed(() =>
  sortByBasePrice(result.value.items, (route.query.ordenar as string) ?? ""),
);

const heading = computed(() => {
  const category = route.query.categoria as string;
  return CATEGORIES.includes(category as Category)
    ? CATEGORY_LABELS[category]
    : "Catálogo completo";
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-8 px-5 py-12 sm:px-8">
    <PageHeading
      :eyebrow="`${result.total} ${result.total === 1 ? 'item' : 'itens'}`"
      :title="heading"
      description="Filtre por linha, material ou pedido mínimo. Todos os preços caem por faixa de volume."
    />

    <ProductFilters />

    <div v-if="items.length" class="space-y-8">
      <ProductGrid :products="items" />
      <AppPagination
        :page="result.page"
        :page-count="result.pageCount"
        :total="result.total"
        @change="(page) => setFilters({ pagina: page })"
      />
    </div>

    <EmptyState
      v-else
      title="Nenhum item encontrado"
      description="Ajuste a busca ou remova os filtros para ver o catálogo completo."
    />
  </div>
</template>
