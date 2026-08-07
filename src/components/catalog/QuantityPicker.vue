<script setup lang="ts">
import { computed, ref } from "vue";
import AppButton from "@/components/ui/AppButton.vue";
import { useQuoteStore } from "@/stores/quote";
import { nextPriceBreak, resolveUnitPrice } from "@/lib/pricing";
import { formatNumber, formatPrice } from "@/lib/format";
import type { Product } from "@/types";

const props = defineProps<{ product: Product }>();
const emit = defineEmits<{ "update:quantity": [value: number] }>();

const quote = useQuoteStore();
const quantity = ref(props.product.moq);
const added = ref(false);

const unitPrice = computed(() => resolveUnitPrice(props.product.priceBreaks, quantity.value));
const subtotal = computed(() => unitPrice.value * quantity.value);
const upcoming = computed(() => nextPriceBreak(props.product.priceBreaks, quantity.value));

const missingForNext = computed(() =>
  upcoming.value ? upcoming.value.minQuantity - quantity.value : 0,
);

const setQuantity = (value: number) => {
  quantity.value = Math.max(props.product.moq, value);
  emit("update:quantity", quantity.value);
};

const addToQuote = () => {
  quote.add(props.product, quantity.value);
  added.value = true;
  window.setTimeout(() => (added.value = false), 2000);
};
</script>

<template>
  <div class="space-y-4 border border-line bg-panel p-5">
    <div class="flex items-end justify-between gap-4">
      <div>
        <p class="tag">Preço estimado</p>
        <p class="mt-1 font-mono text-2xl text-blueprint">{{ formatPrice(unitPrice) }}</p>
        <p class="font-mono text-xs text-steel">por {{ product.unit }}</p>
      </div>
      <div class="text-right">
        <p class="tag">Subtotal</p>
        <p class="mt-1 font-mono text-lg text-blueprint">{{ formatPrice(subtotal) }}</p>
      </div>
    </div>

    <div class="space-y-2">
      <label :for="`qty-${product.id}`" class="tag">Quantidade</label>
      <div class="flex items-stretch">
        <button
          type="button"
          class="w-10 border border-line-strong bg-mist font-mono text-blueprint transition-colors hover:bg-steel-200 disabled:opacity-40"
          :disabled="quantity <= product.moq"
          aria-label="Diminuir quantidade"
          @click="setQuantity(quantity - product.moq)"
        >
          −
        </button>
        <input
          :id="`qty-${product.id}`"
          type="number"
          :min="product.moq"
          :step="product.moq"
          :value="quantity"
          class="h-10 w-full border-y border-line-strong bg-panel text-center font-mono text-sm text-blueprint focus:outline-none"
          @change="setQuantity(Number(($event.target as HTMLInputElement).value))"
        />
        <button
          type="button"
          class="w-10 border border-line-strong bg-mist font-mono text-blueprint transition-colors hover:bg-steel-200"
          aria-label="Aumentar quantidade"
          @click="setQuantity(quantity + product.moq)"
        >
          +
        </button>
      </div>
      <p class="font-mono text-[0.625rem] text-steel">
        Pedido mínimo de {{ formatNumber(product.moq) }} {{ product.unit }}, múltiplos do mínimo.
      </p>
    </div>

    <p v-if="upcoming" class="bg-signal-soft p-3 text-xs text-blueprint">
      Adicione mais {{ formatNumber(missingForNext) }} {{ product.unit }} e o preço cai para
      {{ formatPrice(upcoming.unitPrice) }}/{{ product.unit }}.
    </p>

    <AppButton size="lg" block @click="addToQuote">
      {{ added ? "Adicionado à cotação" : "Adicionar à cotação" }}
    </AppButton>
  </div>
</template>
