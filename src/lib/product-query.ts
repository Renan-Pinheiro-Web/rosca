import type { LocationQuery } from "vue-router";
import type { QueryOptions } from "@/lib/query";
import { listPrice } from "@/lib/pricing";
import { CATEGORIES, MATERIALS, type Category, type Material, type Product } from "@/types";

const readParam = (query: LocationQuery, key: string) => (query[key] as string) ?? "";

const isCategory = (value: string): value is Category => CATEGORIES.includes(value as Category);
const isMaterial = (value: string): value is Material => MATERIALS.includes(value as Material);

export const buildProductQuery = (query: LocationQuery, pageSize = 9): QueryOptions<Product> => {
  const category = readParam(query, "categoria");
  const material = readParam(query, "material");
  const page = Number(query.pagina);

  const sortMap: Record<string, QueryOptions<Product>["sort"]> = {
    nome: { field: "name", direction: "asc" },
    "menor-moq": { field: "moq", direction: "asc" },
  };

  return {
    search: { term: readParam(query, "busca"), fields: ["name", "code", "summary", "dimension"] },
    match: {
      category: isCategory(category) ? category : undefined,
      material: isMaterial(material) ? material : undefined,
    },
    sort: sortMap[readParam(query, "ordenar")],
    page: Number.isFinite(page) && page > 0 ? page : 1,
    pageSize,
  };
};

export const sortByBasePrice = (items: Product[], active: string) =>
  active === "menor-preco"
    ? [...items].sort((a, b) => listPrice(a.priceBreaks) - listPrice(b.priceBreaks))
    : items;
