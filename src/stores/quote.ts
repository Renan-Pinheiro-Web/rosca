import { defineStore } from "pinia";
import { computed, ref, watch } from "vue";
import type { Product, QuoteLine } from "@/types";
import { lineTotal } from "@/lib/pricing";

const STORAGE_KEY = "rosca-quote";

const load = (): QuoteLine[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as QuoteLine[]) : [];
  } catch {
    return [];
  }
};

export const useQuoteStore = defineStore("quote", () => {
  const lines = ref<QuoteLine[]>(load());

  watch(
    lines,
    (value) => {
      if (typeof window === "undefined") return;
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    },
    { deep: true },
  );

  const add = (product: Product, quantity: number) => {
    const requested = Math.max(product.moq, quantity);
    const existing = lines.value.find((line) => line.productId === product.id);

    if (existing) {
      existing.quantity += requested;
      return;
    }

    lines.value.push({
      productId: product.id,
      code: product.code,
      slug: product.slug,
      name: product.name,
      unit: product.unit,
      moq: product.moq,
      quantity: requested,
      priceBreaks: product.priceBreaks,
    });
  };

  const setQuantity = (productId: string, quantity: number) => {
    const line = lines.value.find((entry) => entry.productId === productId);
    if (!line) return;
    line.quantity = Math.max(line.moq, quantity);
  };

  const remove = (productId: string) => {
    lines.value = lines.value.filter((line) => line.productId !== productId);
  };

  const clear = () => {
    lines.value = [];
  };

  const count = computed(() => lines.value.length);

  const estimatedTotal = computed(() =>
    lines.value.reduce((sum, line) => sum + lineTotal(line), 0),
  );

  return { lines, add, setQuantity, remove, clear, count, estimatedTotal };
});

