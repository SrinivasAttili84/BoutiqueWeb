/* Price helpers shared by product components. */

export const formatINR = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)

/* Whole-number percent off the MRP; 0 when there is no discount. */
export function discountPercent(price, mrp) {
  return mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0
}
