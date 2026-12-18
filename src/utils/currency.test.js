import { describe, expect, test } from "vitest";

import formatCurrency from "./currency";

describe("formatCurrency", () => {
  test("Formata o preço com vírgula e duas casas decimais", () => {
    expect(formatCurrency(54.9)).toBe("R$ 54,90");
  });

  test("Completa os centavos de um preço inteiro", () => {
    expect(formatCurrency(54)).toBe("R$ 54,00");
  });

  test("Avisa quando o preço não veio", () => {
    expect(formatCurrency(undefined)).toBe("Preço indisponível");
  });
});
