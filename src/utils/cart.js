export const FREE_SHIPPING_ABOVE = 2000
export const STANDARD_SHIPPING = 99

/* Totals for cart lines. Savings against MRP are shown as "Discount". */
export function cartTotals(lines) {
  const subtotal = lines.reduce((sum, l) => sum + l.mrp * l.quantity, 0)
  const payable = lines.reduce((sum, l) => sum + l.price * l.quantity, 0)
  const discount = subtotal - payable
  const shipping = payable === 0 || payable >= FREE_SHIPPING_ABOVE ? 0 : STANDARD_SHIPPING
  return {
    subtotal,
    discount,
    shipping,
    total: payable + shipping,
    items: lines.reduce((s, l) => s + l.quantity, 0),
  }
}
