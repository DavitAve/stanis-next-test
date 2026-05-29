import { calculateOrderTotals } from "../utils/calculations";
import { describe, test, expect } from "vitest";

describe("calculateOrderTotals: Бизнес-логика расчетов заказа", () => {
  test("Должен возвращать нули, если корзина полностью пуста", () => {
    const result = calculateOrderTotals([]);

    expect(result.subtotal).toBe(0);
    expect(result.shipping).toBe(0);
    expect(result.grandTotal).toBe(0);
  });

  test("Должен корректно вычислять Subtotal на основе количества и цены", () => {
    const mockItems = [
      { quantity: 2, unitPrice: 28.0 },
      { quantity: 3, unitPrice: 30.0 },
    ];
    const result = calculateOrderTotals(mockItems);

    expect(result.subtotal).toBe(146.0);
  });

  test("Должен добавлять $25.00 за доставку, если Subtotal меньше или равен $500", () => {
    const mockItems = [{ quantity: 10, unitPrice: 28.0 }];
    const result = calculateOrderTotals(mockItems);

    expect(result.subtotal).toBe(280.0);
    expect(result.shipping).toBe(25.0);
    expect(result.grandTotal).toBe(305.0);
  });

  test("Должен давать БЕСПЛАТНУЮ доставку ($0.00), если Subtotal строго выше $500", () => {
    const mockItems = [{ quantity: 20, unitPrice: 28.0 }];
    const result = calculateOrderTotals(mockItems);

    expect(result.subtotal).toBe(560.0);
    expect(result.shipping).toBe(0);
    expect(result.grandTotal).toBe(560.0);
  });

  test("Должен добавлять $25.00 за доставку, если Subtotal находится ровно на границе ($500.00)", () => {
    const mockItems = [{ quantity: 20, unitPrice: 25.0 }];
    const result = calculateOrderTotals(mockItems);

    expect(result.subtotal).toBe(500.0);
    expect(result.shipping).toBe(25.0);
    expect(result.grandTotal).toBe(525.0);
  });
});
