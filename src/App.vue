<script setup lang="ts">
import { RouterView } from "vue-router";
import AppHeader from "@/components/layout/AppHeader.vue";
import AppFooter from "@/components/layout/AppFooter.vue";
import SkipLink from "@/components/layout/SkipLink.vue";
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <SkipLink />
    <AppHeader />
    <main id="conteudo" tabindex="-1" class="flex-1">
      <RouterView />
    </main>
    <AppFooter />
  </div>
</template>
