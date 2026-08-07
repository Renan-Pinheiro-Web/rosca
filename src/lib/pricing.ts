import type { PriceBreak, QuoteLine } from "@/types";

export const resolveUnitPrice = (breaks: PriceBreak[], quantity: number) => {
  const sorted = [...breaks].sort((a, b) => a.minQuantity - b.minQuantity);
  const applicable = sorted.filter((entry) => quantity >= entry.minQuantity);
  const tier = applicable.at(-1) ?? sorted[0];

  return tier?.unitPrice ?? 0;
};

export const nextPriceBreak = (breaks: PriceBreak[], quantity: number) => {
  const sorted = [...breaks].sort((a, b) => a.minQuantity - b.minQuantity);
  return sorted.find((entry) => entry.minQuantity > quantity) ?? null;
};

export const lineTotal = (line: QuoteLine) =>
  resolveUnitPrice(line.priceBreaks, line.quantity) * line.quantity;

export const listPrice = (breaks: PriceBreak[]) => {
  const sorted = [...breaks].sort((a, b) => a.minQuantity - b.minQuantity);
  return sorted[0]?.unitPrice ?? 0;
};

export const bestPrice = (breaks: PriceBreak[]) => {
  const sorted = [...breaks].sort((a, b) => a.unitPrice - b.unitPrice);
  return sorted[0]?.unitPrice ?? 0;
};

export const maxDiscountPercent = (breaks: PriceBreak[]) => {
  const list = listPrice(breaks);
  const best = bestPrice(breaks);
  if (list === 0) return 0;

  return Math.round(((list - best) / list) * 100);
};
