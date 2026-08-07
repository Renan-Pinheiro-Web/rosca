<script setup lang="ts">
import { RouterLink } from "vue-router";
import ProductGrid from "@/components/catalog/ProductGrid.vue";
import AppButton from "@/components/ui/AppButton.vue";
import { CATEGORIES } from "@/types";
import { CATEGORY_LABELS } from "@/lib/format";
import { featuredProducts } from "@/data/repository";

const featured = featuredProducts(6);

const CATEGORY_HINTS: Record<string, string> = {
  fixadores: "Parafusos, porcas, arruelas e chumbadores.",
  ferramentas: "Brocas, discos, chaves e machos.",
  vedacao: "O'rings, retentores, juntas e fitas.",
  transmissao: "Rolamentos, polias, correntes e engrenagens.",
};

const STEPS = [
  { code: "01", title: "Monte a cotação", text: "Junte os itens e as quantidades que precisa." },
  { code: "02", title: "Envie a solicitação", text: "Preencha os dados da empresa e o prazo." },
  { code: "03", title: "Receba a proposta", text: "Resposta com preço fechado em até 1 dia útil." },
];
</script>

<template>
  <div>
    <section class="border-b border-line bg-panel">
      <div class="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:py-24">
        <div class="space-y-6">
          <p class="tag">Catálogo B2B · preço por volume</p>
          <h1 class="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-blueprint sm:text-5xl">
            Suprimento industrial com preço que cai conforme o volume.
          </h1>
          <p class="max-w-md text-base text-steel">
            Fixadores, ferramentas, vedação e transmissão com faixas de preço transparentes por
            quantidade. Monte sua cotação e receba uma proposta fechada.
          </p>
          <div class="flex flex-wrap gap-3">
            <AppButton size="lg" to="/produtos">Ver catálogo</AppButton>
            <AppButton size="lg" variant="outline" to="/produtos?categoria=fixadores">
              Ver fixadores
            </AppButton>
          </div>
        </div>

        <div class="border border-line bg-mist p-6 sm:p-8">
          <p class="tag">Como funciona</p>
          <ol class="mt-6 space-y-5">
            <li v-for="step in STEPS" :key="step.code" class="flex gap-4">
              <span class="font-mono text-lg text-signal">{{ step.code }}</span>
              <div>
                <p class="font-display font-medium text-blueprint">{{ step.title }}</p>
                <p class="text-sm text-steel">{{ step.text }}</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <section class="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
      <p class="tag">Linhas</p>
      <h2 class="mt-2 font-display text-2xl font-semibold tracking-tight text-blueprint">
        Quatro famílias de produto
      </h2>
      <div class="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
        <RouterLink
          v-for="category in CATEGORIES"
          :key="category"
          :to="`/produtos?categoria=${category}`"
          class="group bg-panel p-6 transition-colors hover:bg-mist"
        >
          <h3 class="font-display text-lg font-medium tracking-tight text-blueprint">
            {{ CATEGORY_LABELS[category] }}
          </h3>
          <p class="mt-2 text-sm text-steel">{{ CATEGORY_HINTS[category] }}</p>
          <span class="mt-4 inline-block font-mono text-xs text-signal">Ver linha →</span>
        </RouterLink>
      </div>
    </section>

    <section class="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="tag">Catálogo</p>
          <h2 class="mt-2 font-display text-2xl font-semibold tracking-tight text-blueprint">
            Itens de giro
          </h2>
        </div>
        <AppButton variant="outline" to="/produtos">Ver todos</AppButton>
      </div>
      <div class="mt-8">
        <ProductGrid :products="featured" />
      </div>
    </section>
  </div>
</template>
