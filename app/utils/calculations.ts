export interface CartItemSummary {
  quantity: number;
  unitPrice: number;
}

export function calculateOrderTotals(items: CartItemSummary[]) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0,
  );
  
  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 25;
  const grandTotal = subtotal + shipping;

  return {
    subtotal,
    shipping,
    grandTotal,
  };
}