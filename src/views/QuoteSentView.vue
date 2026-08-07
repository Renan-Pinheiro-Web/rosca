<script setup lang="ts">
import { useRoute } from "vue-router";
import AppButton from "@/components/ui/AppButton.vue";

const route = useRoute();
</script>

<template>
  <div class="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
    <div class="mx-auto max-w-lg space-y-6 border border-line bg-panel p-8 text-center">
      <div class="mx-auto flex size-12 items-center justify-center rounded-full bg-go-soft">
        <span class="font-mono text-lg text-go">✓</span>
      </div>
      <div class="space-y-2">
        <h1 class="font-display text-2xl font-semibold tracking-tight text-blueprint">
          Solicitação enviada
        </h1>
        <p class="text-sm text-steel">
          Nossa equipe responde com a proposta em até 1 dia útil, no e-mail informado.
        </p>
      </div>

      <div class="border-y border-line py-4">
        <p class="tag">Protocolo</p>
        <p class="mt-2 font-mono text-2xl text-blueprint">{{ route.params.code }}</p>
      </div>

      <AppButton block to="/produtos">Voltar ao catálogo</AppButton>
    </div>
  </div>
</template>
