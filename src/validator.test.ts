import { TicketValidator } from "./validator";

describe("TicketValidator - Validação de Título de Chamados", () => {
  describe("Títulos Válidos", () => {
    test("deve aceitar título com o tamanho mínimo permitido (5 caracteres)", () => {
      expect(TicketValidator.isValidTitle("Login")).toBe(true);
    });

    test("deve aceitar título com tamanho intermediário válido", () => {
      expect(TicketValidator.isValidTitle("Erro ao emitir nota fiscal")).toBe(true);
    });

    test("deve aceitar título com exatamente 100 caracteres", () => {
      const maxTitle = "a".repeat(100);
      expect(TicketValidator.isValidTitle(maxTitle)).toBe(true);
    });

    test("deve desconsiderar espaços nas extremidades ao contar os caracteres válidos", () => {
      expect(TicketValidator.isValidTitle("   Rede instável   ")).toBe(true);
    });
  });

  describe("Títulos Inválidos", () => {
    test("deve rejeitar valores nulos ou indefinidos", () => {
      expect(TicketValidator.isValidTitle(null)).toBe(false);
      expect(TicketValidator.isValidTitle(undefined)).toBe(false);
    });

    test("deve rejeitar string vazia ou apenas com espaços", () => {
      expect(TicketValidator.isValidTitle("")).toBe(false);
      expect(TicketValidator.isValidTitle("    ")).toBe(false);
    });

    test("deve rejeitar título com menos de 5 caracteres", () => {
      expect(TicketValidator.isValidTitle("Erro")).toBe(false);
      expect(TicketValidator.isValidTitle("  ab  ")).toBe(false);
    });

    test("deve rejeitar título com mais de 100 caracteres", () => {
      const longTitle = "a".repeat(101);
      expect(TicketValidator.isValidTitle(longTitle)).toBe(false);
    });
  });
});
