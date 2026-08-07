export const CATEGORIES = ["fixadores", "ferramentas", "vedacao", "transmissao"] as const;

export type Category = (typeof CATEGORIES)[number];

export const MATERIALS = ["aco-inox", "aco-carbono", "latao", "nylon", "aluminio"] as const;

export type Material = (typeof MATERIALS)[number];

export type PriceBreak = {
  minQuantity: number;
  unitPrice: number;
};

export type Product = {
  id: string;
  code: string;
  slug: string;
  name: string;
  category: Category;
  material: Material;
  summary: string;
  description: string;
  dimension: string;
  unit: string;
  moq: number;
  leadTimeDays: number;
  priceBreaks: PriceBreak[];
  attributes: { label: string; value: string }[];
};

export type QuoteLine = {
  productId: string;
  code: string;
  slug: string;
  name: string;
  unit: string;
  moq: number;
  quantity: number;
  priceBreaks: PriceBreak[];
};

export type Paginated<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
};
