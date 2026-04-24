/**
 * Calculate the total price of items after applying a discount.
 *
 * @param {Array<{price: number, quantity: number}>} items
 * @param {number} discount - A value between 0 and 1 (e.g. 0.1 = 10% off)
 * @returns {number} The discounted total, rounded to 2 decimal places
 */
export function calculateTotal(items, discount = 0) {
  if (!Array.isArray(items)) {
    throw new TypeError('items must be an array');
  }

  for (const item of items) {
    if (item.price < 0) {
      throw new RangeError('Item price cannot be negative');
    }
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal * (1 - discount);
  return Math.round(total * 100) / 100;
}
