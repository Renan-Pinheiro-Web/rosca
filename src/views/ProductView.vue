<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import ProductBlueprint from "@/components/catalog/ProductBlueprint.vue";
import PriceBreakTable from "@/components/catalog/PriceBreakTable.vue";
import QuantityPicker from "@/components/catalog/QuantityPicker.vue";
import ProductGrid from "@/components/catalog/ProductGrid.vue";
import AppBadge from "@/components/ui/AppBadge.vue";
import NotFoundView from "./NotFoundView.vue";
import { findProductBySlug, listRelated } from "@/data/repository";
import { CATEGORY_LABELS, MATERIAL_LABELS, formatNumber } from "@/lib/format";

const route = useRoute();
const previewQuantity = ref(0);

const product = computed(() => findProductBySlug(route.params.slug as string));
const related = computed(() => (product.value ? listRelated(product.value) : []));

watch(
  product,
  (value) => {
    previewQuantity.value = value?.moq ?? 0;
  },
  { immediate: true },
);
</script>

<template>
  <NotFoundView v-if="!product" />

  <div v-else class="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
    <nav aria-label="Trilha" class="tag flex flex-wrap items-center gap-2">
      <RouterLink to="/produtos" class="transition-colors hover:text-blueprint">Catálogo</RouterLink>
      <span aria-hidden="true">/</span>
      <RouterLink
        :to="`/produtos?categoria=${product.category}`"
        class="transition-colors hover:text-blueprint"
      >
        {{ CATEGORY_LABELS[product.category] }}
      </RouterLink>
    </nav>

    <div class="mt-8 grid gap-10 lg:grid-cols-2">
      <div class="space-y-4">
        <div class="aspect-square border border-line bg-panel">
          <ProductBlueprint :category="product.category" :seed="product.id" />
        </div>
        <dl class="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
          <div v-for="attr in product.attributes" :key="attr.label" class="bg-panel p-3">
            <dt class="tag">{{ attr.label }}</dt>
            <dd class="mt-1 font-mono text-sm text-blueprint">{{ attr.value }}</dd>
          </div>
        </dl>
      </div>

      <div class="space-y-6">
        <div class="space-y-3">
          <div class="flex flex-wrap items-center gap-2">
            <AppBadge tone="blueprint">{{ product.code }}</AppBadge>
            <AppBadge>{{ MATERIAL_LABELS[product.material] }}</AppBadge>
            <AppBadge tone="go">Entrega em {{ product.leadTimeDays }} dias úteis</AppBadge>
          </div>
          <h1 class="font-display text-3xl font-semibold leading-tight tracking-tight text-blueprint">
            {{ product.name }}
          </h1>
          <p class="text-base text-steel">{{ product.summary }}</p>
        </div>

        <QuantityPicker :product="product" @update:quantity="(value) => (previewQuantity = value)" />

        <div class="space-y-2">
          <p class="tag">Faixas de preço</p>
          <PriceBreakTable
            :price-breaks="product.priceBreaks"
            :unit="product.unit"
            :quantity="previewQuantity"
          />
          <p class="font-mono text-[0.625rem] text-steel">
            Pedido mínimo de {{ formatNumber(product.moq) }} {{ product.unit }} por item.
          </p>
        </div>

        <div class="space-y-2">
          <p class="tag">Especificação</p>
          <p class="text-sm leading-relaxed text-steel">{{ product.description }}</p>
        </div>
      </div>
    </div>

    <section v-if="related.length" class="mt-20">
      <p class="tag">Mesma linha</p>
      <h2 class="mt-2 font-display text-2xl font-semibold tracking-tight text-blueprint">
        Itens relacionados
      </h2>
      <div class="mt-8">
        <ProductGrid :products="related" />
      </div>
    </section>
  </div>
</template>
