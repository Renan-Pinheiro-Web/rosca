<script setup lang="ts">
import { computed } from "vue";
import AppButton from "@/components/ui/AppButton.vue";
import FormField from "@/components/ui/FormField.vue";
import TextInput from "@/components/ui/TextInput.vue";
import SelectInput from "@/components/ui/SelectInput.vue";
import { useQueryFilters } from "@/composables/useQueryFilters";
import { useDebouncedFilter } from "@/composables/useDebouncedFilter";
import { CATEGORY_LABELS, MATERIAL_LABELS } from "@/lib/format";
import { CATEGORIES, MATERIALS } from "@/types";

const { get, setFilters } = useQueryFilters();
const search = useDebouncedFilter("busca");

const SORTS = [
  { value: "", label: "Relevância" },
  { value: "menor-preco", label: "Menor preço base" },
  { value: "menor-moq", label: "Menor pedido mínimo" },
  { value: "nome", label: "Nome A–Z" },
];

const hasFilters = computed(
  () => Boolean(get("busca") || get("categoria") || get("material") || get("ordenar")),
);

const clearAll = () => {
  search.reset();
  setFilters({ busca: "", categoria: "", material: "", ordenar: "", pagina: "" });
};
</script>

<template>
  <div class="grid gap-4 border border-line bg-panel p-4 sm:grid-cols-2 lg:grid-cols-4">
    <FormField label="Buscar" name="busca" class="sm:col-span-2 lg:col-span-1">
      <template #busca>
        <TextInput
          id="busca"
          type="search"
          :model-value="search.value.value"
          placeholder="Código, nome ou medida"
          @update:model-value="search.update"
        />
      </template>
    </FormField>

    <FormField label="Categoria" name="categoria">
      <template #categoria>
        <SelectInput
          id="categoria"
          :model-value="get('categoria')"
          @update:model-value="(value) => setFilters({ categoria: value })"
        >
          <option value="">Todas</option>
          <option v-for="category in CATEGORIES" :key="category" :value="category">
            {{ CATEGORY_LABELS[category] }}
          </option>
        </SelectInput>
      </template>
    </FormField>

    <FormField label="Material" name="material">
      <template #material>
        <SelectInput
          id="material"
          :model-value="get('material')"
          @update:model-value="(value) => setFilters({ material: value })"
        >
          <option value="">Todos</option>
          <option v-for="material in MATERIALS" :key="material" :value="material">
            {{ MATERIAL_LABELS[material] }}
          </option>
        </SelectInput>
      </template>
    </FormField>

    <FormField label="Ordenar" name="ordenar">
      <template #ordenar>
        <SelectInput
          id="ordenar"
          :model-value="get('ordenar')"
          @update:model-value="(value) => setFilters({ ordenar: value })"
        >
          <option v-for="sort in SORTS" :key="sort.value" :value="sort.value">
            {{ sort.label }}
          </option>
        </SelectInput>
      </template>
    </FormField>

    <div v-if="hasFilters" class="sm:col-span-2 lg:col-span-4">
      <AppButton variant="ghost" size="sm" @click="clearAll">Limpar filtros</AppButton>
    </div>
  </div>
</template>
