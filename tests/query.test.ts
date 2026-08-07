import { describe, expect, it } from "vitest";
import { queryCollection } from "@/lib/query";

type Row = { id: string; name: string; code: string; moq: number };

const rows: Row[] = [
  { id: "1", name: "Parafuso Sextavado", code: "FIX-1", moq: 50 },
  { id: "2", name: "Broca Aço Rápido", code: "FER-1", moq: 10 },
  { id: "3", name: "Rolamento Rígido", code: "TRA-1", moq: 5 },
  { id: "4", name: "Anel O'ring", code: "VED-1", moq: 100 },
];

describe("queryCollection", () => {
  it("busca ignorando acentuação", () => {
    const result = queryCollection(rows, { search: { term: "aco rapido", fields: ["name"] } });

    expect(result.items).toHaveLength(1);
    expect(result.items[0].id).toBe("2");
  });

  it("filtra por correspondência exata", () => {
    const result = queryCollection(rows, { match: { code: "TRA-1" } });

    expect(result.items).toHaveLength(1);
  });

  it("ignora filtros vazios", () => {
    const result = queryCollection(rows, { match: { code: undefined } });

    expect(result.items).toHaveLength(4);
  });

  it("ordena números em ordem crescente", () => {
    const result = queryCollection(rows, { sort: { field: "moq", direction: "asc" } });

    expect(result.items[0].moq).toBe(5);
  });

  it("pagina e corrige página fora do intervalo", () => {
    const result = queryCollection(rows, { page: 9, pageSize: 2 });

    expect(result.page).toBe(2);
    expect(result.pageCount).toBe(2);
  });
});
