<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import { cn } from "@/lib/cn";
import type { RouteLocationRaw } from "vue-router";

const props = withDefaults(
  defineProps<{
    variant?: "primary" | "outline" | "ghost" | "danger";
    size?: "sm" | "md" | "lg";
    block?: boolean;
    type?: "button" | "submit";
    disabled?: boolean;
    to?: RouteLocationRaw;
  }>(),
  { variant: "primary", size: "md", block: false, type: "button", disabled: false },
);

const variants = {
  primary: "bg-blueprint text-panel hover:bg-blueprint-700",
  outline: "border border-line-strong bg-panel text-blueprint hover:border-blueprint",
  ghost: "text-steel hover:bg-mist hover:text-blueprint",
  danger: "bg-stop text-panel hover:bg-blueprint",
};

const sizes = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-sm",
};

const classes = computed(() =>
  cn(
    "inline-flex items-center justify-center gap-2 rounded-panel font-medium transition-colors disabled:pointer-events-none disabled:opacity-45",
    variants[props.variant],
    sizes[props.size],
    props.block && "w-full",
  ),
);
</script>

<template>
  <RouterLink v-if="to" :to="to" :class="classes">
    <slot />
  </RouterLink>
  <button v-else :type="type" :disabled="disabled" :class="classes">
    <slot />
  </button>
</template>
