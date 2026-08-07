import { describe, expect, it } from "vitest";
import {
  bestPrice,
  lineTotal,
  listPrice,
  maxDiscountPercent,
  nextPriceBreak,
  resolveUnitPrice,
} from "@/lib/pricing";
import type { PriceBreak, QuoteLine } from "@/types";

const breaks: PriceBreak[] = [
  { minQuantity: 50, unitPrice: 180 },
  { minQuantity: 250, unitPrice: 155 },
  { minQuantity: 1000, unitPrice: 128 },
];

describe("resolveUnitPrice", () => {
  it("usa a primeira faixa quando a quantidade é o mínimo", () => {
    expect(resolveUnitPrice(breaks, 50)).toBe(180);
  });

  it("sobe de faixa exatamente no limite", () => {
    expect(resolveUnitPrice(breaks, 250)).toBe(155);
  });

  it("aplica a maior faixa para grandes volumes", () => {
    expect(resolveUnitPrice(breaks, 5000)).toBe(128);
  });

  it("mantém a primeira faixa abaixo do mínimo declarado", () => {
    expect(resolveUnitPrice(breaks, 10)).toBe(180);
  });

  it("não quebra com lista vazia", () => {
    expect(resolveUnitPrice([], 100)).toBe(0);
  });
});

describe("nextPriceBreak", () => {
  it("aponta a próxima faixa disponível", () => {
    expect(nextPriceBreak(breaks, 100)?.minQuantity).toBe(250);
  });

  it("retorna null quando já está na melhor faixa", () => {
    expect(nextPriceBreak(breaks, 1000)).toBeNull();
  });
});

describe("lineTotal", () => {
  it("multiplica preço da faixa pela quantidade", () => {
    const line: QuoteLine = {
      productId: "f-01",
      code: "FIX-8842",
      slug: "x",
      name: "Parafuso",
      unit: "un",
      moq: 50,
      quantity: 250,
      priceBreaks: breaks,
    };

    expect(lineTotal(line)).toBe(155 * 250);
  });
});

describe("resumo de preços", () => {
  it("listPrice devolve o preço da menor faixa", () => {
    expect(listPrice(breaks)).toBe(180);
  });

  it("bestPrice devolve o menor preço unitário", () => {
    expect(bestPrice(breaks)).toBe(128);
  });

  it("maxDiscountPercent calcula a economia máxima", () => {
    expect(maxDiscountPercent(breaks)).toBe(29);
  });

  it("maxDiscountPercent é zero sem faixas", () => {
    expect(maxDiscountPercent([])).toBe(0);
  });
});
