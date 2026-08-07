<script setup lang="ts">
import { computed } from "vue";
import { cn } from "@/lib/cn";

const props = withDefaults(
  defineProps<{ tone?: "neutral" | "blueprint" | "signal" | "go" | "stop" }>(),
  { tone: "neutral" },
);

const tones = {
  neutral: "bg-mist text-steel",
  blueprint: "bg-blueprint text-panel",
  signal: "bg-signal-soft text-signal",
  go: "bg-go-soft text-go",
  stop: "bg-stop-soft text-stop",
};

const classes = computed(() =>
  cn(
    "inline-flex items-center rounded-panel px-2 py-1 font-mono text-[0.625rem] uppercase tracking-[0.1em]",
    tones[props.tone],
  ),
);
</script>

<template>
  <span :class="classes"><slot /></span>
</template>
