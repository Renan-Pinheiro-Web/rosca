import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

export function useQueryFilters() {
  const route = useRoute();
  const router = useRouter();

  const get = (key: string) => (route.query[key] as string) ?? "";

  const setFilters = (changes: Record<string, string | number | undefined>) => {
    const query = { ...route.query };

    for (const [key, value] of Object.entries(changes)) {
      if (value === undefined || value === "") delete query[key];
      else query[key] = String(value);
    }

    if (!("pagina" in changes)) delete query.pagina;

    router.push({ query });
  };

  const page = computed(() => {
    const value = Number(route.query.pagina);
    return Number.isFinite(value) && value > 0 ? value : 1;
  });

  return { get, setFilters, page, route };
}
