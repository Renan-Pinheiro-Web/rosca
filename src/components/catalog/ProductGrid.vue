<script setup lang="ts">
import ProductCard from "./ProductCard.vue";
import type { Product } from "@/types";

defineProps<{ products: Product[] }>();
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <ProductCard v-for="product in products" :key="product.id" :product="product" />
  </div>
</template>
