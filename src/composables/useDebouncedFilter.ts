import { ref } from "vue";
import { useQueryFilters } from "./useQueryFilters";

export function useDebouncedFilter(key: string, delay = 350) {
  const { get, setFilters } = useQueryFilters();
  const value = ref(get(key));
  let timer: ReturnType<typeof setTimeout> | null = null;

  const update = (next: string) => {
    value.value = next;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => setFilters({ [key]: next }), delay);
  };

  const reset = () => {
    value.value = "";
    if (timer) clearTimeout(timer);
  };

  return { value, update, reset };
}
