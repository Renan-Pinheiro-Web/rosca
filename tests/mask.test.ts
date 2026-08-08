import { describe, expect, it } from "vitest";
import { maskCnpj, maskPhone } from "@/lib/mask";

describe("maskCnpj", () => {
  it("formata progressivamente enquanto digita", () => {
    expect(maskCnpj("1")).toBe("1");
    expect(maskCnpj("12")).toBe("12");
    expect(maskCnpj("123")).toBe("12.3");
    expect(maskCnpj("123456")).toBe("12.345.6");
    expect(maskCnpj("12345678")).toBe("12.345.678");
    expect(maskCnpj("123456789")).toBe("12.345.678/9");
    expect(maskCnpj("12345678000199")).toBe("12.345.678/0001-99");
  });

  it("ignora caracteres não numéricos na entrada", () => {
    expect(maskCnpj("12.345.678/0001-99")).toBe("12.345.678/0001-99");
  });

  it("trunca além de 14 dígitos", () => {
    expect(maskCnpj("123456780001999999")).toBe("12.345.678/0001-99");
  });
});

describe("maskPhone", () => {
  it("formata telefone fixo (10 dígitos)", () => {
    expect(maskPhone("8")).toBe("(8");
    expect(maskPhone("85")).toBe("(85");
    expect(maskPhone("853000")).toBe("(85) 3000");
    expect(maskPhone("8530000000")).toBe("(85) 3000-0000");
  });

  it("formata celular (11 dígitos) com o 9º dígito", () => {
    expect(maskPhone("85900000000")).toBe("(85) 90000-0000");
  });

  it("ignora caracteres não numéricos na entrada", () => {
    expect(maskPhone("(85) 3000-0000")).toBe("(85) 3000-0000");
  });

  it("trunca além de 11 dígitos", () => {
    expect(maskPhone("859000000001234")).toBe("(85) 90000-0000");
  });
});
