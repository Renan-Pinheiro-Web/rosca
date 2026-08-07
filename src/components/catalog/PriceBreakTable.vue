<script setup lang="ts">
import { computed } from "vue";
import { resolveUnitPrice } from "@/lib/pricing";
import { formatNumber, formatPrice } from "@/lib/format";
import type { PriceBreak } from "@/types";

const props = defineProps<{
  priceBreaks: PriceBreak[];
  unit: string;
  quantity?: number;
}>();

const sorted = computed(() => [...props.priceBreaks].sort((a, b) => a.minQuantity - b.minQuantity));

const activePrice = computed(() =>
  props.quantity ? resolveUnitPrice(props.priceBreaks, props.quantity) : null,
);

const rows = computed(() =>
  sorted.value.map((entry, index) => {
    const next = sorted.value[index + 1];
    const range = next
      ? `${formatNumber(entry.minQuantity)} – ${formatNumber(next.minQuantity - 1)}`
      : `${formatNumber(entry.minQuantity)}+`;

    return {
      range,
      unitPrice: entry.unitPrice,
      active: activePrice.value === entry.unitPrice,
    };
  }),
);
</script>

<template>
  <table class="w-full border border-line text-sm">
    <caption class="sr-only">Preço por faixa de quantidade</caption>
    <thead>
      <tr class="border-b border-line bg-mist">
        <th scope="col" class="tag px-3 py-2 text-left font-normal">Quantidade ({{ unit }})</th>
        <th scope="col" class="tag px-3 py-2 text-right font-normal">Preço unitário</th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="row in rows"
        :key="row.range"
        :class="row.active ? 'bg-signal-soft' : ''"
        class="border-b border-line/60 last:border-0"
      >
        <td class="px-3 py-2 font-mono">
          {{ row.range }}
          <span v-if="row.active" class="ml-1 text-signal">← sua faixa</span>
        </td>
        <td class="px-3 py-2 text-right font-mono">{{ formatPrice(row.unitPrice) }}</td>
      </tr>
    </tbody>
  </table>
</template>
