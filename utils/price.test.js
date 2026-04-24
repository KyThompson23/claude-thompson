import { describe, it, expect } from 'vitest';
import { calculateTotal } from './price.js';

describe('calculateTotal', () => {
  // --- 正常情况 ---
  describe('normal cases', () => {
    it('calculates total for a single item without discount', () => {
      const items = [{ price: 100, quantity: 2 }];
      expect(calculateTotal(items)).toBe(200);
    });

    it('calculates total for multiple items without discount', () => {
      const items = [
        { price: 50, quantity: 3 },
        { price: 20, quantity: 1 },
      ];
      expect(calculateTotal(items)).toBe(170);
    });

    it('applies a discount correctly', () => {
      const items = [{ price: 200, quantity: 1 }];
      expect(calculateTotal(items, 0.1)).toBe(180);
    });

    it('rounds result to 2 decimal places', () => {
      const items = [{ price: 10, quantity: 1 }];
      // 10 * (1 - 0.333) = 6.67
      expect(calculateTotal(items, 0.333)).toBe(6.67);
    });
  });

  // --- 边界情况 ---
  describe('edge cases', () => {
    it('returns 0 for an empty array', () => {
      expect(calculateTotal([])).toBe(0);
    });

    it('returns full price when discount is 0', () => {
      const items = [{ price: 100, quantity: 1 }];
      expect(calculateTotal(items, 0)).toBe(100);
    });

    it('returns 0 when discount is 1 (100% off)', () => {
      const items = [{ price: 100, quantity: 1 }];
      expect(calculateTotal(items, 1)).toBe(0);
    });

    it('handles items with quantity 0', () => {
      const items = [{ price: 100, quantity: 0 }];
      expect(calculateTotal(items)).toBe(0);
    });
  });

  // --- 异常情况 ---
  describe('error cases', () => {
    it('throws TypeError when items is null', () => {
      expect(() => calculateTotal(null)).toThrow(TypeError);
      expect(() => calculateTotal(null)).toThrow('items must be an array');
    });

    it('throws TypeError when items is undefined', () => {
      expect(() => calculateTotal(undefined)).toThrow(TypeError);
    });

    it('throws TypeError when items is not an array (string)', () => {
      expect(() => calculateTotal('100')).toThrow(TypeError);
    });

    it('throws RangeError when an item has a negative price', () => {
      const items = [{ price: -10, quantity: 1 }];
      expect(() => calculateTotal(items)).toThrow(RangeError);
      expect(() => calculateTotal(items)).toThrow('Item price cannot be negative');
    });
  });
});
