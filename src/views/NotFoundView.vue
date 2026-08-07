<script setup lang="ts">
import AppButton from "@/components/ui/AppButton.vue";
</script>

<template>
  <div class="mx-auto flex min-h-[60vh] w-full max-w-6xl flex-col items-center justify-center gap-5 px-5 text-center sm:px-8">
    <p class="tag">Erro 404</p>
    <h1 class="font-display text-3xl font-semibold tracking-tight text-blueprint">
      Página não encontrada
    </h1>
    <p class="max-w-sm text-sm text-steel">
      O endereço acessado não existe ou o item saiu de linha.
    </p>
    <AppButton to="/">Voltar ao início</AppButton>
  </div>
</template>
