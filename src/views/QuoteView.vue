<script setup lang="ts">
import { storeToRefs } from "pinia";
import QuoteLines from "@/components/quote/QuoteLines.vue";
import QuoteForm from "@/components/quote/QuoteForm.vue";
import AppButton from "@/components/ui/AppButton.vue";
import EmptyState from "@/components/ui/EmptyState.vue";
import PageHeading from "@/components/layout/PageHeading.vue";
import { useQuoteStore } from "@/stores/quote";
import { formatPrice } from "@/lib/format";

const quote = useQuoteStore();
const { lines, estimatedTotal } = storeToRefs(quote);
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-8 px-5 py-12 sm:px-8">
    <PageHeading
      eyebrow="Solicitação de orçamento"
      title="Sua cotação"
      description="Revise os itens, ajuste as quantidades e envie para receber uma proposta com preço fechado."
    />

    <EmptyState
      v-if="lines.length === 0"
      title="Sua cotação está vazia"
      description="Adicione itens do catálogo para montar uma solicitação de orçamento."
    >
      <AppButton to="/produtos">Ver catálogo</AppButton>
    </EmptyState>

    <div v-else class="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
      <div>
        <QuoteLines />
      </div>

      <div class="space-y-6">
        <div class="space-y-3 border border-line bg-panel p-5">
          <p class="tag">Estimativa</p>
          <div class="flex items-baseline justify-between">
            <span class="text-sm text-steel">Total estimado</span>
            <span class="font-mono text-xl text-blueprint">{{ formatPrice(estimatedTotal) }}</span>
          </div>
          <p class="bg-mist p-3 text-xs text-steel">
            Valor calculado pelas faixas de preço do catálogo. A proposta final considera prazo,
            frete e condição de pagamento.
          </p>
        </div>

        <QuoteForm />
      </div>
    </div>
  </div>
</template>
