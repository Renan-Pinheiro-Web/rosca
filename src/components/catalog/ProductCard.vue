<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import ProductBlueprint from "./ProductBlueprint.vue";
import AppBadge from "@/components/ui/AppBadge.vue";
import { bestPrice, listPrice, maxDiscountPercent } from "@/lib/pricing";
import { CATEGORY_LABELS, MATERIAL_LABELS, formatNumber, formatPrice } from "@/lib/format";
import type { Product } from "@/types";

const props = defineProps<{ product: Product }>();

const from = computed(() => listPrice(props.product.priceBreaks));
const best = computed(() => bestPrice(props.product.priceBreaks));
const discount = computed(() => maxDiscountPercent(props.product.priceBreaks));
</script>

<template>
  <article class="group flex flex-col border border-line bg-panel transition-colors hover:border-blueprint">
    <RouterLink :to="`/produtos/${product.slug}`" class="flex flex-1 flex-col">
      <div class="relative aspect-4/3 border-b border-line">
        <ProductBlueprint :category="product.category" :seed="product.id" />
        <span class="absolute left-2 top-2 font-mono text-[0.625rem] text-steel">
          {{ product.code }}
        </span>
        <AppBadge v-if="discount > 0" tone="signal" class="absolute right-2 top-2">
          -{{ discount }}% no volume
        </AppBadge>
      </div>

      <div class="flex flex-1 flex-col gap-3 p-4">
        <div class="flex items-center justify-between gap-2">
          <span class="tag">{{ CATEGORY_LABELS[product.category] }}</span>
          <span class="tag">{{ MATERIAL_LABELS[product.material] }}</span>
        </div>

        <h3 class="font-display text-base leading-snug tracking-tight text-blueprint group-hover:text-blueprint-600">
          {{ product.name }}
        </h3>

        <p class="line-clamp-2 flex-1 text-sm text-steel">{{ product.summary }}</p>

        <dl class="flex justify-between border-t border-line pt-3 text-xs">
          <div>
            <dt class="tag">A partir de</dt>
            <dd class="mt-1 font-mono text-blueprint">{{ formatPrice(from) }}/{{ product.unit }}</dd>
          </div>
          <div class="text-right">
            <dt class="tag">No volume</dt>
            <dd class="mt-1 font-mono text-go">{{ formatPrice(best) }}/{{ product.unit }}</dd>
          </div>
        </dl>

        <p class="font-mono text-[0.625rem] text-steel">
          Pedido mínimo: {{ formatNumber(product.moq) }} {{ product.unit }}
        </p>
      </div>
    </RouterLink>
  </article>
</template>
