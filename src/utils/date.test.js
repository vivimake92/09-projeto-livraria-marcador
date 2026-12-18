import { describe, expect, test } from "vitest";

import formatDate from "./date";

describe("formatDate", () => {
  test("Mostra a data no formato dd/mm/aaaa", () => {
    expect(formatDate("2025-11-08T19:00:00-03:00")).toBe("08/11/2025");
  });

  test("Usa o dia de Brasília em qualquer horário", () => {
    expect(formatDate("2025-11-08T23:00:00-03:00")).toBe("08/11/2025");
  });

  test("Avisa quando a data está ausente", () => {
    expect(formatDate("")).toBe("Data a confirmar");
  });
});
