import { queryCollection, type QueryOptions } from "@/lib/query";
import type { Product } from "@/types";
import { products } from "./products";

export const listProducts = (options: QueryOptions<Product> = {}) =>
  queryCollection(products, options);

export const findProductBySlug = (slug: string) =>
  products.find((product) => product.slug === slug) ?? null;

export const findProductById = (id: string) =>
  products.find((product) => product.id === id) ?? null;

export const listRelated = (product: Product, limit = 3) =>
  products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, limit);

export const featuredProducts = (limit = 4) => products.slice(0, limit);
