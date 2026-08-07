<script setup lang="ts">
import { RouterLink } from "vue-router";
import ProductBlueprint from "@/components/catalog/ProductBlueprint.vue";
import AppButton from "@/components/ui/AppButton.vue";
import { useQuoteStore } from "@/stores/quote";
import { resolveUnitPrice, lineTotal, nextPriceBreak } from "@/lib/pricing";
import { formatNumber, formatPrice } from "@/lib/format";
import { findProductById } from "@/data/repository";
import type { QuoteLine } from "@/types";

defineProps<{ readOnly?: boolean }>();

const quote = useQuoteStore();

const categoryOf = (line: QuoteLine) => findProductById(line.productId)?.category ?? "fixadores";
const upcomingFor = (line: QuoteLine) => nextPriceBreak(line.priceBreaks, line.quantity);
</script>

<template>
  <ul class="divide-y divide-line border border-line bg-panel">
    <li v-for="line in quote.lines" :key="line.productId" class="flex gap-4 p-4">
      <div class="size-20 shrink-0 border border-line">
        <ProductBlueprint :category="categoryOf(line)" :seed="line.productId" />
      </div>

      <div class="flex flex-1 flex-col gap-1">
        <span class="font-mono text-[0.625rem] text-steel">{{ line.code }}</span>
        <RouterLink
          :to="`/produtos/${line.slug}`"
          class="font-display text-sm font-medium leading-snug tracking-tight text-blueprint transition-colors hover:text-blueprint-600"
        >
          {{ line.name }}
        </RouterLink>
        <span class="font-mono text-xs text-steel">
          {{ formatPrice(resolveUnitPrice(line.priceBreaks, line.quantity)) }}/{{ line.unit }}
        </span>

        <template v-if="!readOnly">
          <div class="mt-auto flex flex-wrap items-center gap-3 pt-2">
            <div class="flex items-stretch">
              <button
                type="button"
                class="w-8 border border-line-strong bg-mist font-mono text-xs text-blueprint hover:bg-steel-200 disabled:opacity-40"
                :disabled="line.quantity <= line.moq"
                :aria-label="`Diminuir ${line.name}`"
                @click="quote.setQuantity(line.productId, line.quantity - line.moq)"
              >
                −
              </button>
              <input
                type="number"
                :min="line.moq"
                :step="line.moq"
                :value="line.quantity"
                class="h-8 w-20 border-y border-line-strong bg-panel text-center font-mono text-xs text-blueprint focus:outline-none"
                :aria-label="`Quantidade de ${line.name}`"
                @change="quote.setQuantity(line.productId, Number(($event.target as HTMLInputElement).value))"
              />
              <button
                type="button"
                class="w-8 border border-line-strong bg-mist font-mono text-xs text-blueprint hover:bg-steel-200"
                :aria-label="`Aumentar ${line.name}`"
                @click="quote.setQuantity(line.productId, line.quantity + line.moq)"
              >
                +
              </button>
            </div>

            <button
              type="button"
              class="font-mono text-xs text-steel transition-colors hover:text-stop"
              @click="quote.remove(line.productId)"
            >
              Remover
            </button>
          </div>

          <p v-if="upcomingFor(line)" class="pt-1 font-mono text-[0.625rem] text-signal">
            +{{ formatNumber(upcomingFor(line)!.minQuantity - line.quantity) }} {{ line.unit }} →
            {{ formatPrice(upcomingFor(line)!.unitPrice) }}/{{ line.unit }}
          </p>
        </template>

        <p v-else class="mt-auto font-mono text-xs text-steel">
          {{ formatNumber(line.quantity) }} {{ line.unit }}
        </p>
      </div>

      <p class="font-mono text-sm text-blueprint">{{ formatPrice(lineTotal(line)) }}</p>
    </li>
  </ul>

  <div v-if="!readOnly" class="pt-4">
    <AppButton variant="ghost" size="sm" @click="quote.clear">Esvaziar cotação</AppButton>
  </div>
</template>
