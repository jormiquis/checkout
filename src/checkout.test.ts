import { describe, it, expect } from 'vitest'
import { Checkout } from './checkout'

describe('Checkout', () => {
  it('should return a 0 total when there are no items', () => {
    const checkout = new Checkout({});
    const price = checkout.total();

    expect(price).toBe(0);
  });
});
